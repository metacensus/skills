#!/usr/bin/env bash
# Runs make/release.mk's targets in a temporary repository whose origin is a
# local bare repository, left in the system temporary directory; exits 1 on
# the first case that fails.
set -euo pipefail

fragment=$(cd "$(dirname "$0")" && pwd)/release.mk
work=$(mktemp -d)

export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME=test GIT_AUTHOR_EMAIL=test@example.invalid
export GIT_COMMITTER_NAME=test GIT_COMMITTER_EMAIL=test@example.invalid

git init -q --bare "$work/origin.git"
git init -q -b main "$work/repo"
cd "$work/repo"
git remote add origin "$work/origin.git"
cat >Makefile <<EOF
.DEFAULT_GOAL := help
include $fragment
EOF
git add Makefile
git commit -qm init

fail() { echo "FAIL: $*" >&2; exit 1; }

# release ARGS... EXPECTED_TAG: the release succeeds and origin holds an annotated EXPECTED_TAG.
release() {
	local want=${*: -1}
	make -s release "${@:1:$#-1}" >/dev/null 2>&1 || fail "make release ${*:1:$#-1} refused"
	git ls-remote --exit-code --tags origin "refs/tags/$want" >/dev/null || fail "$want not on origin"
	[ "$(git cat-file -t "$want")" = tag ] || fail "$want is not annotated"
	[ "$(git tag -l --format='%(contents:subject)' "$want")" = "Release ${want#v}" ] || fail "$want message"
	echo "ok: release ${*:1:$#-1} -> $want"
}

# refused ARGS... MESSAGE: the release fails, saying MESSAGE, and tags nothing.
refused() {
	local want=${*: -1} out before
	before=$(git tag -l | wc -l)
	if out=$(make -s release "${@:1:$#-1}" 2>&1); then fail "make release ${*:1:$#-1} succeeded"; fi
	[[ $out == *"$want"* ]] || fail "make release ${*:1:$#-1} said: $out"
	[ "$(git tag -l | wc -l)" = "$before" ] || fail "make release ${*:1:$#-1} tagged"
	echo "ok: release ${*:1:$#-1} refused"
}

[ -z "$(make -s latest)" ] || fail "latest with no tags"
echo "ok: latest prints nothing before a release"

release TYPE=major v0.1.0
release TYPE=patch v0.1.1
release TYPE=minor v0.2.0
release TYPE=major v1.0.0
release v1.0.1
[ "$(make -s latest)" = v1.0.1 ] || fail "latest after releases"
echo "ok: latest prints v1.0.1"

git tag -a v9.0.0-rc.1 -m rc
[ "$(make -s latest)" = v1.0.1 ] || fail "latest took a prerelease"
echo "ok: latest ignores a prerelease tag"
release TYPE=patch v1.0.2

refused TYPE=bogus "Invalid version bump type 'bogus'"
refused TYPE= "TYPE must be specified"
refused VERSION=1.2 "Invalid version format '1.2'"
release VERSION=v2.0.0 v2.0.0

# A tag on origin the local clone lacks is still refused.
git tag -d v2.0.0 >/dev/null
refused VERSION=2.0.0 "Tag v2.0.0 already exists on origin"
git fetch -q --tags origin

# A repository's release-guard refuses before anything is tagged.
cat >>Makefile <<'EOF'
release-guard:
	@echo "Error: guarded" >&2; exit 1
EOF
refused TYPE=patch "Error: guarded"
git checkout -q Makefile

# FIRST_VERSION and HOOKS_DIR are taken from the including Makefile.
git init -q --bare "$work/fresh-origin.git"
git init -q -b main "$work/fresh"
cd "$work/fresh"
git remote add origin "$work/fresh-origin.git"
printf 'FIRST_VERSION := 1.0.0\nHOOKS_DIR := .githooks\ninclude %s\n' "$fragment" >Makefile
git add Makefile
git commit -qm init
refused FIRST_VERSION=1.0 TYPE=patch "Invalid version format '1.0'"
release TYPE=minor v1.0.0
make -s hooks >/dev/null
[ "$(git config core.hooksPath)" = .githooks ] || fail "HOOKS_DIR"
echo "ok: HOOKS_DIR sets core.hooksPath"

make -s help | grep -q 'make release' || fail "help lists release"
echo "ok: help lists the fragment's targets"

# RELEASE_CONFIRM prints its line and asks; without a terminal only YES=1 proceeds.
printf 'RELEASE_CONFIRM := About to tag and push $$TAG.\ninclude %s\n' "$fragment" >Makefile
refused TYPE=patch "Refusing to release non-interactively; pass YES=1 if you mean it."
out=$(make -s release TYPE=patch YES=1 </dev/null 2>/dev/null) || fail "release YES=1 refused"
[[ $out == *"About to tag and push v1.0.1."* ]] || fail "RELEASE_CONFIRM line: $out"
echo "ok: RELEASE_CONFIRM asks, and YES=1 answers"

# An empty HOOKS_DIR defines no hooks target; RELEASE_OWN leaves release to the repository.
printf 'HOOKS_DIR :=\nRELEASE_OWN := 1\ninclude %s\n## release — its own\nrelease:\n\t@echo own\n' "$fragment" >Makefile
[ "$(make release 2>&1)" = own ] || fail "RELEASE_OWN: $(make release 2>&1)"
make -s hooks >/dev/null 2>&1 && fail "hooks defined with an empty HOOKS_DIR"
make -s help | grep -q 'make hooks' && fail "help lists hooks with an empty HOOKS_DIR"
[ "$(make -s help | grep -c 'make release ')" = 1 ] || fail "help lists release once: $(make -s help)"
echo "ok: HOOKS_DIR empty and RELEASE_OWN"
