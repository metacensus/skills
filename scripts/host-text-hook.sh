#!/usr/bin/env bash
# A PreToolUse hook on Bash: blocks a gh post to a public repository whose text names one of its owner's
# private or internal repositories, as OWNER/NAME or NAME#N. Exit 2 blocks the call and shows stderr to the agent.
cmd=$(jq -r '.tool_input.command // empty')
grep -Eq 'gh (pr|issue) (create|comment|edit|review)|gh release (create|edit)' <<<"$cmd" || exit 0
repo=$(grep -Eo -- '(-R|--repo)[= ][^ ]+' <<<"$cmd" | head -1 | sed -E 's/^(-R|--repo)[= ]//')
read -r owner visibility < <(gh repo view ${repo:+"$repo"} --json owner,visibility -q '.owner.login+" "+.visibility' 2>/dev/null)
[ "$visibility" = PUBLIC ] || exit 0
text=$cmd
for f in $(grep -Eo -- '(--body-file|-F)[= ][^ ]+' <<<"$cmd" | sed -E 's/^(--body-file|-F)[= ]//'); do
  [ -f "$f" ] && text+=$'\n'$(cat "$f")
done
names=$(gh repo list "$owner" -L 1000 --json name,visibility -q '.[] | select(.visibility != "PUBLIC") | .name' | sed 's/\./\\./g')
[ -n "$names" ] || exit 0
hits=$(grep -Eio -f <(sed -E "s@.*@$owner/&([^A-Za-z0-9._-]|\$)|(^|[^A-Za-z0-9._-])&#[0-9]@" <<<"$names") <<<"$text" | sed -E 's/^[^A-Za-z0-9]//; s/[^A-Za-z0-9]$//' | sort -u)
[ -z "$hits" ] && exit 0
echo "Blocked: this post to a public repository names a private repository ($(paste -sd, - <<<"$hits")). Describe it in words, then post again." >&2
exit 2
