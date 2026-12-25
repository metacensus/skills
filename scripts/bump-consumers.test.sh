#!/usr/bin/env bash
# Runs the text logic of .github/workflows/bump-consumers.yml, each step's
# `run:` extracted with yq, over fixture trees and a stub gh, left in the
# system temporary directory; exits 1 on the first case that fails.
set -euo pipefail

workflow=$(cd "$(dirname "$0")/.." && pwd)/.github/workflows/bump-consumers.yml
work=$(mktemp -d)
hex_old=1111111111111111111111111111111111111111
hex_new=2222222222222222222222222222222222222222

fail() { echo "FAIL: $*" >&2; exit 1; }

# A stub gh prints $GH_STUB, whatever it is asked.
mkdir "$work/bin"
printf '#!/usr/bin/env bash\nprintf "%%s\\n" "$GH_STUB"\n' >"$work/bin/gh"
chmod +x "$work/bin/gh"
export PATH="$work/bin:$PATH" GH_STUB=

# step JOB ID: runs that step's script as Actions does, in the current directory, and prints what it wrote to GITHUB_OUTPUT.
step() {
	local script
	script=$(yq ".jobs.$1.steps[] | select(.id == \"$2\") | .run" "$workflow")
	[ -n "$script" ] || fail "no step $1.$2"
	: >"$work/output"
	GITHUB_OUTPUT="$work/output" GITHUB_STEP_SUMMARY=/dev/null bash --noprofile --norc -eo pipefail -c "$script" >/dev/null || fail "$1.$2 exited $?"
	cat "$work/output"
}

# expect WHAT GOT WANT
expect() {
	[ "$2" = "$3" ] || fail "$1: got '$2', want '$3'"
	echo "ok: $1"
}

# put FILE: writes stdin to FILE under the manifests, making its directory.
put() { mkdir -p "$(dirname "$MANIFESTS/$1")"; cat >"$MANIFESTS/$1"; }

export MANIFESTS="$work/manifests" PACKAGE=github.com/o/lib ECOSYSTEM=gomod
put api/go.mod <<'EOF'
module github.com/o/api

require (
	github.com/o/lib v0.67.0
	golang.org/x/text v0.20.0 // indirect
)
EOF
put api/tools/go.mod <<'EOF'
module github.com/o/api/tools

require github.com/o/lib v0.66.0 // indirect
EOF
put commented/go.mod <<'EOF'
module github.com/o/commented

require (
	// github.com/o/lib v0.67.0
	golang.org/x/text v0.20.0
)

replace github.com/o/lib => ../lib
EOF
put sibling/go.mod <<'EOF'
module github.com/o/sibling

require github.com/o/lib-extra v0.1.0
EOF
expect "gomod: a require at the root and in tools/, not a comment, a replace or a longer path" \
	"$(step discover match)" \
	'consumers=[{"repo":"api","paths":["go.mod","tools/go.mod"],"current":"v0.66.0"}]'

rm -r "$MANIFESTS"
export PACKAGE=@o/lib ECOSYSTEM=npm
put ui/package.json <<'EOF'
{ "dependencies": { "@o/lib": "0.45.0" } }
EOF
put mono/package.json <<'EOF'
{ "private": true, "devDependencies": { "typescript": "5.9.0" } }
EOF
put mono/web/package.json <<'EOF'
{ "devDependencies": { "@o/lib": "^0.44.1" } }
EOF
put pinned/ts/package.json <<EOF
{ "dependencies": { "@o/lib": "github:o/lib#$hex_old&path:ts" } }
EOF
expect "npm: an exact pin and a workspace member, not a git source" \
	"$(step discover match)" \
	'consumers=[{"repo":"mono","paths":["web/package.json"],"current":"0.44.1"},{"repo":"ui","paths":["package.json"],"current":"0.45.0"}]'

export ECOSYSTEM=pnpm-git
expect "pnpm-git: a git source's commit, not a registry pin" \
	"$(step discover match)" \
	"consumers=[{\"repo\":\"pinned\",\"paths\":[\"ts/package.json\"],\"current\":\"$hex_old\"}]"

rm -r "$MANIFESTS"
export PACKAGE=SKILLS_VERSION ECOSYSTEM=make
put api/Makefile <<'EOF'
SKILLS_VERSION := v0.9.0
SKILLS := .bin/skills-$(SKILLS_VERSION)
EOF
put tool/Makefile <<'EOF'
# SKILLS_VERSION := v0.1.0
SKILLS_VERSION_NEXT := v0.2.0
EOF
put plain/Makefile <<'EOF'
SKILLS_VERSION?=v0.8.1 # pinned
EOF
expect "make: the variable's assignment, not a comment or a longer name" \
	"$(step discover match)" \
	'consumers=[{"repo":"api","paths":["Makefile"],"current":"v0.9.0"},{"repo":"plain","paths":["Makefile"],"current":"v0.8.1"}]'

export PACKAGE=github.com/o/lib REPO=o/api
GH_STUB="11 deps/github.com/o/lib-v0.68.0
12 deps/github.com/o/lib-extra-v0.1.0
13 deps/github.com/o/lib-$hex_old
14 deps/github.com/o/lib-next
15 deps/github.com/o/other-v1.0.0"
expect "open bumps: a version or a commit, not a longer name's or a word" \
	"$(step bump open)" \
	"bumps<<EOF
11 v0.68.0
13 $hex_old
EOF"

GH_STUB=
# newer CURRENT VERSION BUMPS: the skip step's verdict.
newer() { CURRENT=$1 VERSION=$2 BUMPS=$3 step bump newer; }
expect "at the version skips" "$(newer v0.69.0 v0.69.0 '')" bump=false
expect "past the version skips" "$(newer v0.70.0 v0.69.0 '')" bump=false
expect "behind the version bumps" "$(newer v0.68.0 v0.69.0 '11 v0.68.5')" bump=true
expect "an open bump to a newer version skips" "$(newer v0.68.0 v0.69.0 '11 v0.70.0')" bump=false
expect "an open bump to this version is rebuilt" "$(newer v0.68.0 v0.69.0 '11 v0.69.0')" bump=true
expect "npm behind bumps" "$(newer 0.45.0 0.46.0 '')" bump=true
GH_STUB=ahead
expect "a commit ahead of a pseudo-version bumps" "$(newer v0.0.0-20261201000000-abcdefabcdef "$hex_new" '')" bump=true
GH_STUB=behind
expect "a commit behind the pin skips" "$(newer "$hex_old" "$hex_new" '')" bump=false

mkdir -p "$work/consumer/web"
cd "$work/consumer"
cat >web/package.json <<EOF
{
  "dependencies": {
    "@o/lib": "git+https://github.com/o/lib.git#$hex_old&path:ts",
    "@o/lib-extra": "github:o/lib-extra#$hex_old&path:ts"
  }
}
EOF
cat >pnpm-workspace.yaml <<EOF
packages: [web]
allowBuilds:
  "@o/lib@git+https://github.com/o/lib.git#$hex_old&path:ts": true
  "@o/lib@github:o/lib#$hex_old&path:ts": true
  "@o/lib-extra@github:o/lib-extra#$hex_old&path:ts": true
EOF
expect "pnpm-git reports the workspace root" \
	"$(PACKAGE=@o/lib CURRENT=$hex_old VERSION=$hex_new ECOSYSTEM=pnpm-git PATHS=web/package.json step bump rewrite)" "roots=. "
expect "pnpm-git moves the specifier, not a longer name's" "$(cat web/package.json)" "{
  \"dependencies\": {
    \"@o/lib\": \"git+https://github.com/o/lib.git#$hex_new&path:ts\",
    \"@o/lib-extra\": \"github:o/lib-extra#$hex_old&path:ts\"
  }
}"
expect "pnpm-git moves both allowBuilds key forms, not a longer name's" "$(cat pnpm-workspace.yaml)" "packages: [web]
allowBuilds:
  \"@o/lib@git+https://github.com/o/lib.git#$hex_new&path:ts\": true
  \"@o/lib@github:o/lib#$hex_new&path:ts\": true
  \"@o/lib-extra@github:o/lib-extra#$hex_old&path:ts\": true"

mkdir -p "$work/npm"
cd "$work/npm"
printf '{ "dependencies": { "@o/lib": "^0.44.1", "@o/lib-extra": "^0.44.1" } }\n' >package.json
touch package-lock.json
expect "npm reports the lockfile's directory" \
	"$(PACKAGE=@o/lib VERSION=0.46.0 ECOSYSTEM=npm PATHS=package.json step bump rewrite)" "roots=. "
expect "npm pins the version exactly, not a longer name's" \
	"$(cat package.json)" '{ "dependencies": { "@o/lib": "0.46.0", "@o/lib-extra": "^0.44.1" } }'

mkdir -p "$work/make"
cd "$work/make"
printf 'SKILLS_VERSION?=v0.8.1 # pinned\nSKILLS_VERSION_NEXT := v0.8.1\nSKILLS := .bin/skills-$(SKILLS_VERSION)\n' >Makefile
PACKAGE=SKILLS_VERSION VERSION=v0.10.0 ECOSYSTEM=make PATHS=Makefile step bump rewrite >/dev/null
expect "make moves the variable's tag, not a longer name's" "$(cat Makefile)" 'SKILLS_VERSION?=v0.10.0 # pinned
SKILLS_VERSION_NEXT := v0.8.1
SKILLS := .bin/skills-$(SKILLS_VERSION)'
