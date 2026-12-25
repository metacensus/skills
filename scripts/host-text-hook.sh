#!/usr/bin/env bash
# A PreToolUse hook on Bash: blocks a gh post to a public repository whose text names one of its owner's
# private or internal repositories, as OWNER/NAME or NAME#N. Exit 2 blocks the call and shows stderr to the agent;
# every other exit lets it run, so a missing jq or gh, or no network, blocks nothing.
input=$(cat)
cmd=$(jq -r '.tool_input.command // empty' <<<"$input")
cwd=$(jq -r '.cwd // empty' <<<"$input")
post='(^|[;&|(])[[:space:]]*gh[[:space:]]+((pr|issue)[[:space:]]+(create|comment|edit|review|close|merge)|release[[:space:]]+(create|edit))([[:space:]]|$)'
grep -Eq "$post" <<<"$cmd" || exit 0
unquote() { sed -E "s/^[\"']//; s/[\"']\$//; s|^~|$HOME|"; }
arg() { grep -Eo -- "$1[= ](\"[^\"]*\"|'[^']*'|[^ ;&|]+)" <<<"$cmd" | sed -E "s/^$1[= ]//" | unquote; }

# The target: -R, else a URL given as the subcommand's first argument, else the repository a leading cd enters.
target=$(arg '(^|[[:space:]])(-R|--repo)' | head -1)
[ -n "$target" ] || target=$(grep -Eo 'gh[[:space:]]+(pr|issue)[[:space:]]+[a-z]+[[:space:]]+["'"'"']?https://github\.com/[^/ ]+/[^/ ]+' <<<"$cmd" | head -1 | sed -E 's|.*github\.com/||')
dir=$(arg '(^|[;&(])[[:space:]]*cd' | head -1)
dir=${dir:-$cwd}
read -r owner visibility < <(cd "${dir:-.}" 2>/dev/null && gh repo view ${target:+"$target"} --json owner,visibility -q '.owner.login+" "+.visibility' 2>/dev/null)
[ "$visibility" = PUBLIC ] || exit 0

# What posts: the command less its paths, and each body file.
text=$(sed -E "s@(^|[[:space:]])[\"']?(/|~|\./)[^[:space:]]*@\1@g" <<<"$cmd")
while read -r f; do [ -f "$f" ] || f=$dir/$f; [ -f "$f" ] && text+=$'\n'$(cat "$f"); done < <(arg '(^|[[:space:]])(--body-file|-F)')

names=$(gh repo list "$owner" -L 1000 --json name,visibility -q '.[] | select(.visibility != "PUBLIC") | .name' | sed 's/\./\\./g')
[ -n "$names" ] || exit 0
hits=$(grep -Eio -f <(sed -E "s@.*@$owner/&([^A-Za-z0-9._-]|\$)|(^|[^A-Za-z0-9._/-])&#[0-9]+@" <<<"$names") <<<"$text" | sed -E 's/^[^A-Za-z0-9]//; s/[^A-Za-z0-9]$//' | sort -u)
[ -z "$hits" ] && exit 0
echo "Blocked: this post to a public repository names a private repository ($(paste -sd, - <<<"$hits")). Describe it in words, then post again." >&2
exit 2
