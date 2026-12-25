#!/usr/bin/env bash
# Runs image.yml's checks step over each case in testdata/image/: the case's Dockerfile is built (only its last stage, FROM scratch, so nothing is pulled) and checked, both with the lines of its `build-args` file where it has one; a case passes when it holds no `want` file, and fails saying that file's line otherwise. Exits 1 on the first case that does neither.
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
command -v docker >/dev/null || { echo "FAIL: the user cases need docker" >&2; exit 1; }
command -v yq >/dev/null || { echo "FAIL: reading the step needs yq" >&2; exit 1; }
step=$(yq -e '.jobs.check.steps[] | select(.id == "checks") | .run' "$here/image.yml")

fail() { echo "FAIL: $*" >&2; exit 1; }

for dir in "$here"/testdata/image/*/; do
	case=$(basename "$dir")
	image="image-test/$case:ci"
	args=$(cat "$dir/build-args" 2>/dev/null || true)
	flags=()
	while read -r a; do [ -z "$a" ] || flags+=(--build-arg "$a"); done <<<"$args"
	docker build -q ${flags[@]+"${flags[@]}"} -t "$image" "$dir" >/dev/null
	set +e
	out=$(cd "$dir" && DOCKERFILE=Dockerfile CONTEXT=. NVMRC='' IMAGE=$image TOKEN='' BUILD_ARGS=$args bash -e -c "$step" 2>&1)
	code=$?
	set -e
	docker image rm -f "$image" >/dev/null
	if [ -f "$dir/want" ]; then
		want=$(cat "$dir/want")
		[ "$code" -ne 0 ] || fail "$case passed"
		[[ $out == *"$want"* ]] || fail "$case said: $out"
	else
		[ "$code" -eq 0 ] || fail "$case failed: $out"
	fi
	echo "ok: $case"
done
