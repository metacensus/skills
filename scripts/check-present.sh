#!/bin/sh
# Fails on text that describes a past state, over the tracked files of the git
# working tree it runs in: retired repository and package names, bare issue
# numbers in code comments, and phrases that narrate history.
# usage: [CHECK_PRESENT_NAMES=PATTERN] check-present.sh [names] [numbers] [history];
# all three rules by default.
# Prints path:line: rule: text for each hit; exits 1 on any hit, 2 on misuse.
#
# Exempt: lockfiles; files whose first five lines hold the generated-code
# markers, or that hold Go's generated-code line anywhere, as protoc-gen-go
# writes it below the file's leading comment; paths .gitattributes marks
# linguist-generated, linguist-vendored or dated. A reference to an issue is
# written as its full URL.
set -eu

# Retired repository and package names, read in every tracked text file, with
# any further alternatives a repository sets in CHECK_PRESENT_NAMES, a
# Perl-compatible pattern.
NAMES='metacensus/(ui|api|demo)(?![-\w]|/v\d)|@metacensus/api(?![-\w])|service-ui(?![-\w])'
NAMES="$NAMES${CHECK_PRESENT_NAMES:+|$CHECK_PRESENT_NAMES}"
# An issue or pull request number with no URL around it.
NUMBERS='(?<![\w/#&%.:=-])(?:(?:[a-z][\w.-]*/)?[a-z][\w.-]*)?#\d{1,5}\b(?![\w-])'
# Phrases that narrate a change rather than describe what is.
PHRASES='\b(?i:used to (be|have)|there used to|formerly|ported from|(that|which) (was|were) (removed|dropped|replaced|renamed)|used previously|previously used|for backwards? compat\w*|backwards? compatibility)\b'
# Markers that keep a shim alive, matched as written on any line, code or comment.
MARKERS='\bDeprecated:|@deprecated\b|\bdeprecated = true\b'
# The start of a comment, then anything up to the hit.
COMMENT='(//|/\*|^\s*\*|(^|\s)#(\s|$)|<!--|^\s*--\s).*'

LOCKFILE='(^|/)(package-lock\.json|npm-shrinkwrap\.json|pnpm-lock\.yaml|go\.sum|go\.work\.sum|\.terraform\.lock\.hcl|bun\.lockb|[^/]*\.lock)$'
CODE='\.(go|ts|tsx|js|jsx|mjs|mts|cjs|cts|astro|vue|svelte|html|proto|tf|hcl|tfvars|ya?ml|toml|sh|bash|mk|sql|py|R|rb|rs|java|kt|swift|c|h|lua)$|(^|/)(Makefile|Caddyfile|Dockerfile[^/]*|[^/]*\.Dockerfile)$'

rules=
for arg in "$@"; do
	case $arg in
	names | numbers | history) rules="$rules $arg" ;;
	*) echo "usage: check-present.sh [names] [numbers] [history]" >&2; exit 2 ;;
	esac
done
[ -n "$rules" ] || rules='names numbers history'

cd "$(git rev-parse --show-toplevel)"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

git ls-files >"$work/tracked"
{
	grep -E "$LOCKFILE" "$work/tracked" || true
	git check-attr --stdin linguist-generated linguist-vendored dated <"$work/tracked" |
		sed -n -E 's/^(.*): [a-z-]+: (set|true)$/\1/p'
	git --literal-pathspecs grep -l -I -E '^// Code generated .* DO NOT EDIT\.$' -- . || true
	git --literal-pathspecs grep -l -I -E 'DO NOT EDIT|@generated' -- . | while IFS= read -r f; do
		if head -n 5 "$f" | grep -q -E 'DO NOT EDIT|@generated'; then printf '%s\n' "$f"; fi
	done
} | sort -u >"$work/exempt"
grep -v -x -F -f "$work/exempt" "$work/tracked" >"$work/all" || true
grep -E "$CODE" "$work/all" >"$work/code" || true
grep -E '\.md$' "$work/all" >"$work/md" || true

# scan RULE FILES PATTERN: print each line of FILES that PATTERN matches as a hit of RULE.
scan() {
	[ -s "$2" ] || return 0
	tr '\n' '\0' <"$2" | xargs -0 git --literal-pathspecs grep -n -I -P -e "$3" -- 2>>"$work/err" |
		sed "s/^\([^:]*\):\([0-9]*\):/\1:\2: $1: /" >>"$work/hits" || true
}

: >"$work/hits"
: >"$work/err"
for rule in $rules; do
	case $rule in
	names) scan names "$work/all" "$NAMES" ;;
	numbers) scan numbers "$work/code" "$COMMENT$NUMBERS" ;;
	history)
		scan history "$work/code" "$COMMENT$PHRASES|$MARKERS"
		scan history "$work/md" "$PHRASES|$MARKERS"
		;;
	esac
done

if [ -s "$work/err" ]; then cat "$work/err" >&2; exit 2; fi
if [ -s "$work/hits" ]; then cat "$work/hits"; exit 1; fi
