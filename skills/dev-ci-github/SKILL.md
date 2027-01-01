---
name: dev-ci-github
description: How to run CI and release on GitHub Actions for Go and Node repositories. Trigger when writing or reviewing a workflow, Makefile target, pre-commit or pre-push hook, Dockerfile build step, or release process, or when deciding what CI should gate; and when setting up Dependabot, vulnerability scanning or dependency auto-merge.
---

## CI runs `make`

Every check is a `make` target that a workflow step calls rather than re-spells. `make check` runs everything CI does but the freshness diff, and `make help` prints from `## target — what it does` comments.

## One toolchain, read from a committed file

- **Go** comes from `go-version-file: go.mod`.
- **Tools** — buf, protoc plugins, mockery — are `tool` directives in the `go.mod` of a module consumers never import, installed into a repo-local `.bin` that heads `PATH` for generation; any other tool is a release binary whose version and sha256 sit in a committed file (the Makefile or a checksums file) and are verified with `sha256sum -c` before it runs. A run never `go install`s or `go run`s `…@v` a tool.
- **Generation runs under `GOWORK=off` and `GOTOOLCHAIN`** read from that `go.mod`, with a guard that fails when the value reads empty. `GOWORK=off` keeps a workspace member from rebuilding the generators at another version, which protoc-gen-go stamps into every file; `GOTOOLCHAIN` pins the compiler exactly, since a newer gofmt reformats generated comments; Go accepts an empty `GOTOOLCHAIN=` silently.
- **A cache key carries the job's name and the files that pin it** — `go.sum`, `go.mod`, `Makefile` — so parallel jobs never overwrite one cache; setup-go's built-in cache keys on `go.sum` alone, so a job sets `cache: false` and keys `actions/cache` itself, and a tool that is slow to build is cached the same way, built once.
- **Node** comes from `node-version-file: .nvmrc`, and the Dockerfile's `node` base carries the same major; dependencies install with `npm ci` from the committed lockfile, and tools run from `node_modules`, never a global install.
- **The lockfile is written on Linux**, in a `node` container of that major: one written on macOS can drop other platforms' nested optional dependencies, which `npm ci` refuses.
- **Third-party images a workflow runs**, service containers and `container:` jobs included, are pinned by digest.

## Committed output matches its source

- **Generated code and build output**: CI regenerates and builds, then fails on `git diff --exit-code` and on any untracked file.
- **Modules**: `go mod tidy` leaves `go.mod` and `go.sum` unchanged.
- **Formatting and vet**: `gofmt -l` prints nothing and `prettier --check` passes; `go vet` runs as golangci-lint's `govet` linter, with the `integration` and `artifact` build tags, not as a separate step.
- **Lint**: golangci-lint runs from a committed config.
- **Pre-commit hooks reach tools through `make`, check, never rewrite, and exclude generated paths**; installing them is opt-in, and CI is the enforcement.

## Workflow shape

- **An orchestrator per trigger** calls reusable `workflow_call` checks, in parallel: a `needs:` edge only where a job consumes another's output, the aggregate job apart.
- **One aggregate job**, the only required status check, depends on every check under `if: always()` and fails unless each result is `success`, since a skipped required job reports as passing; the one skip it accepts is a draft's, a pull request workflow listing `ready_for_review` among its `types` and putting `if: ${{ !github.event.pull_request.draft }}` on its check jobs, and the aggregate reads `github.event.pull_request.draft` into its `jq` so a job skipped for any other reason fails; a scan caller stays outside it, so a path filter never leaves the check pending.
- **`concurrency` cancels a pull request's superseded runs and nothing else**: `group: ${{ github.workflow }}-${{ github.event_name == 'pull_request' && github.event.pull_request.number || github.run_id }}` with `cancel-in-progress: ${{ github.event_name == 'pull_request' }}`, so a PR's runs share one group and a new commit to the PR cancels the run before it, while a push to main, a tag, a schedule, a dispatch or a merge-queue run has a group of its own, never cancelled and never left pending behind another; a workflow whose run changes something outside itself (applies infrastructure, deploys, rolls out, publishes, releases) queues instead, `cancel-in-progress: false`, grouped by what it changes, but one whose every write checks that it still acts on main's head, as `astro-site.yml`'s promote and restart do, needs no queue, so its pushes take the run-id group; a reusable workflow declares none, since its `github.workflow` is its caller's.
- **A shared scan's caller filters its `pull_request` trigger by `paths` to the scan's triggers**: manifests, lockfiles, Node pins, Dockerfiles and the caller's own workflow file for the vulnerability scan, `.github/**` for the actions audit, so a pull request runs the scan only when a file that can change its result changed (it reads `go.mod` and npm or pnpm lockfiles; bun lockfiles and Dockerfiles only trigger it); on a push to main, on its nightly `schedule` and on dispatch it runs unfiltered, so new advisories are still caught.
- **`permissions: contents: read`** at the top; a job that needs more grants it to itself.
- **A push to main or a merge-queue run skips its tests when a green `pull_request` run held its tree**: the caller's test jobs `needs` this repository's `tree-passed.yml`, whose header holds the caller shape.
- **Test runners set their workers explicitly**, as [`dev-ui-testing`](../dev-ui-testing/SKILL.md#one-harness) counts them.
- **`timeout-minutes`** on every job; **path filters** where a repository holds several deployables.

## Vulnerabilities

- **The reusable workflows in `metacensus/skills`'s `.github/workflows/` implement the rest**, called as `uses: metacensus/skills/.github/workflows/<file>@<sha>` with a full SHA: `vulnerability-scan.yml`, `image-scan.yml`, `license-scan.yml`, `dependabot-merge.yml`, `actions-audit.yml` and `gitleaks.yml`.
- **Go** runs `govulncheck` and fails on any vulnerability the code calls, fix or not: that is exposure.
- **Node** runs `npm audit --omit=dev --json` (`pnpm audit --prod --json` for a pnpm lockfile) and fails on every entry reaching a `high` or `critical` advisory whose own package, the entry whose `via` holds it, has a fix: `fixAvailable` `true` or a change, major or not, that is no downgrade of what the lockfile installs. A dependent's own `fixAvailable` does not count, since npm can offer one that removes nothing (pnpm: `patched_versions` is not `<0.0.0`); the rest of the high or critical entries are listed as upstream-blocked. `--audit-level` cannot filter on fix availability, so the filter reads the JSON.
- **A published image** is scanned nightly and fails on a finding at high or above that has a fix; a weekly rebuild, from a `schedule:` the repository adds to its build workflow, runs that build and never deploys.
- **A release ships its commit's `sha-<7>` image, never `main`**: the weekly rebuild moves `main` alone, since `sha-` tags are immutable, so the nightly scan, which reads `main`, can pass while a release carries the older image. A fixed base image reaches a release through a commit: the digest-pinned `FROM` moves by a base-image pull request, its push to `main` builds the new `sha-` image, and a release cut at that commit or after it ships the fix; a release at an earlier commit still ships what that commit built.
- **An image finding that waits on an upstream release** goes in the repository's `.trivyignore.yaml` with a `statement` and an `expired_at` at most 90 days out: the run's step summary still lists it, and it fails again once it expires. With `report-issue`, a red scheduled run opens or comments on an issue labelled `security-scan`, and the next green one closes it.
- **Every `uses:` is pinned to a commit SHA with a version comment** (`@<sha> # vX.Y.Z`), and zizmor's `unpinned-uses` fails the gate on one that is not: Dependabot alerts never fire for SHA-pinned actions, and zizmor reads advisories for them from the version comment.
- **Every ecosystem surfaces an advisory within a day**, a pull request that adds a first call into an already-vulnerable dependency included: the nightly runs above, with zizmor's `known-vulnerable-actions` for Actions; Dependabot alerts cover `uv`/`pip` and never fail a run; Terraform gets version updates only, since no advisory source covers it.
- **Dev-only findings are reported and never fail a run**: as Dependabot alerts and in the run's step summary.
- **`dependabot.yml` covers every ecosystem the repository has** (`gomod`, `npm`, `uv`/`pip`, `docker`, `github-actions`, `terraform`) with a grouped config in every repository: version updates are grouped (`applies-to: version-updates`) and security updates are grouped (`applies-to: security-updates`, `group-by: dependency-name`), which merges one dependency's update across a `directories:` list into one PR. Generator pins (protoc plugins, buf, ts-proto and the like) are `ignore`d and move by hand with the regeneration they need, since `ignore` also suppresses their security updates; their advisories still surface through Dependabot alerts and the nightly scan, which a person acts on with the same regeneration. TypeScript majors are `ignore`d until an Epic takes the migration, and a dependency known to break on update gets its own group so it cannot hold the rest.
- **A Dependabot PR merges without a person** only when `dependabot/fetch-metadata` runs with `alert-lookup: true` and a token that reads Dependabot alerts (an App installation token or a PAT, since `GITHUB_TOKEN` cannot) and outputs a non-empty `ghsa-id` and an `update-type` of `version-update:semver-patch`, the aggregate required check is green, and it is neither a language runtime (the Go `go` or `toolchain` directive) nor a base image (the `docker` ecosystem).
- **A release-age wait** (pnpm `minimumReleaseAge`, Dependabot `cooldown`, or the manager's equivalent) holds a new version back for a stated time; packages from publishers the repository trusts (`minimumReleaseAgeExclude`, `cooldown.exclude`) skip it, so adopting a version of one's own does not wait.
- **The auto-merge job grants itself `contents: write` and `pull-requests: write`**, and needs the repository's "Allow auto-merge" setting on.
- **Where auto-merge cannot run**, as in a private repository on GitHub Free, the PR takes the `security-patch` label and waits for a person. Base-image, image-digest and Go-patch PRs never merge unattended; an agent or person carrying the repository's CI merges them once CI and the image test are green.

## Licenses

- **`license-scan.yml` fails on a dependency whose license is outside the repository's allow-list**, an unknown license included, on every pull request and nightly; every manifest, dev tooling included, is held to the one list, since the scan cannot tell what ships. The allow-list starts from the default `metacensus/skills` keeps for the root license, and an added id, or a license override in `osv-scanner.toml`, lands through a reviewed pull request carrying its why.

## CI blocks every merge

- **Every repository requires its aggregate check from creation**: a repository ruleset with `required_status_checks` on `~DEFAULT_BRANCH`, organization admins its only bypass, no review rule. An organization ruleset needs a paid plan.
- **GitHub Free answers 403** to a private repository's rulesets and branch protection; the ruleset lands once the plan allows it.
- **Never ask whether CI should block merges**, nor offer going without a required check.

## Test the artifact CI built

The build job builds the image once with buildx `load: true` under a CI tag and passes that tag to the artifact suite as `SERVICE_IMAGE`; a pull request builds it for amd64 only.

## Secrets

A job that reads a secret runs on pushes and same-repository pull requests only. A preflight step fails with one line naming the missing secret and the command that sets it, and the test step sets `REQUIRE_*`.

An image build that fetches private packages receives the credential as a BuildKit secret (`RUN --mount=type=secret`) through the build action's `secrets:` input: a `.netrc` under `GOPRIVATE` for Go, an `.npmrc` for Node.

## Before a public push

In a public repository (`gh repo view --json visibility`), `gitleaks git --log-opts="origin/<default>..HEAD"` over the outgoing commits and `gitleaks dir` over the working tree exit 0 before the push. A `pre-push` hook may run both, opt-in as pre-commit hooks are. CI repeats `gitleaks git` over the whole history through `metacensus/skills`'s reusable `gitleaks.yml`, which pins gitleaks by version and checksum, since gitleaks-action needs a license key in an organization's repository.

## Where each build publishes

- **Every push to `main` builds the image once**, for the platforms production runs, and pushes it by digest to the app's private ECR repository beside `check`, not after it, logging in over OIDC to a push role that a preflight step requires. The image test runs on that digest; tagging it `sha-<7>` and `main` and rolling staging wait on `check` and that test, and staging runs `check` beside publish, so a refused manifest stops `main` from moving. The run that rolls staging alone pushes the `sha-` tag, so a `sha-` image exists only for a commit that passed CI and reached staging. The `main` tag moves only while the commit is still `main`'s head (`git ls-remote`), so a re-run of an older run never moves it back.
- **A build is one multi-platform job** when the Dockerfile compiles on `$BUILDPLATFORM` and cross-compiles to `TARGETOS/TARGETARCH`, and **per-platform jobs on native runners** (arm64 on GitHub's arm64 runners, never QEMU) when a `RUN` step executes a target-architecture binary, each pushing by digest, their manifests merged by digest into one tag.
- **Image builds cache** through buildx `type=gha`, `cache-from` and `cache-to` both naming `scope=<image>-<platform>` and `cache-to` setting `mode=max`, and BuildKit cache mounts for the module and build caches; only the weekly rebuild sets `no-cache`. `main` writes the scope and a pull request only reads it, since a cache written on a pull request's ref is readable by no other pull request.
- **Docker Hub receives releases only**; `main` never publishes there.
- **Every release lands in ECR**, the registry production pulls from, as a semver tag on `main`'s `sha-` image; every ECR tag but `main` is immutable.

## Release from a tag

- **`make release TYPE=patch|minor|major`** derives the next semver, refuses an empty result, and refuses a tag that exists on `origin`. A prerelease tag is made by hand (`git tag vX.Y.Z-rc.N`), since `TYPE` derives only a release version.
- **The `release`, `latest`, `help` and `hooks` targets come from one fragment**, this repository's `make/release.mk`, never a copy: a Makefile sets `SHARED_REF` to a commit of this repository, includes `.shared/$(SHARED_REF)/release.mk` with `-include`, and fetches it there with the rule `.shared/$(SHARED_REF)/release.mk: ; mkdir -p $(@D) && curl -fsSL https://raw.githubusercontent.com/metacensus/skills/$(SHARED_REF)/make/release.mk -o $@.tmp && mv $@.tmp $@`, which make runs before reading the include whenever the file is missing; `.shared/` is gitignored, and a fetched copy keeps working offline. It sets the parameters the fragment's header names (`FIRST_VERSION`, `HOOKS_DIR`, `RELEASE_CONFIRM`, `RELEASE_OWN`) before the include, and gives `release-guard` a recipe for its own refusals, which `release` runs first.
- **A Publish issue tracks the tag**, and its title follows it.
- **The release triggers only on a pushed semver tag**: `on: push: tags: ['v[0-9]+.[0-9]+.[0-9]+', 'v[0-9]+.[0-9]+.[0-9]+-*']`.
- **A package release passes on main's green CI run at the tagged commit**, through this repository's `verify-main-ci.yml`, and runs its CI itself through `workflow_call` only when main has no push run at that commit; the tagged commit must be on main. A package released beside an image gates instead on that image's `sha-` existing.
- **The image release builds no image**. It finds the commit's `sha-` image in ECR with `aws ecr batch-get-image` or `docker buildx imagetools inspect`, since the push role holds only push and pull, not `ecr:DescribeImages`, and adds the semver tag with `docker buildx imagetools create --tag <ecr>:<tag> <ecr>:sha-<7>`; a single-platform source takes `--prefer-index=false`, so the semver digest equals the `sha-` digest.
- **A release whose commit has no `sha-` image fails**, its message saying only a commit staging ran can be released: tag one whose `sha-` image exists, `main`'s head after its run or an earlier commit that was head when its run rolled staging.
- **A second registry receives the image by digest** once the ECR tag exists: `docker buildx imagetools create --tag <second>:<tag> <first>@<digest>`; a single-platform source takes `--prefer-index=false` here too, so the copy's digest equals the semver tag's. Its failure fails the run and leaves the ECR tag in place.
- **A prerelease adds its `vX.Y.Z-…` tag in ECR and on Docker Hub; Docker Hub's `latest` moves only when the tag is the highest non-prerelease version tag on `origin`**, the last tag without a `-` in `git ls-remote --tags --refs --sort=v:refname origin 'v*'`.
- **Docker Hub login is OIDC**: `docker/login-action` with the organization as `username`, `DOCKERHUB_OIDC_CONNECTIONID` in its env, and `id-token: write`. Each repository has its own connection, its subject GitHub's immutable `repo:<org>@<owner_id>/<repo>@<repo_id>:ref:refs/tags/v*` (set `use_immutable_subject`).
- **Packages** publish through npm trusted publishing (OIDC) with provenance, from npm 11.5.1 and Node 22.14 or later; a job holding `id-token: write` installs with `--ignore-scripts`, and `repository.url` in `package.json` names the publishing repository, which publishing checks.
- **Before the first release**, an owner creates the Docker Hub repository, private for a private repository, and publishes the first npm version by hand, then registers the GitHub repository and the release workflow's filename as its trusted publisher: OIDC creates neither.
- **A caller pins a skills workflow to a release**: `uses: metacensus/skills/.github/workflows/vulnerability-scan.yml@<sha> # vX.Y.Z`, `<sha>` the commit the tag `vX.Y.Z` names, and a Dependabot `github-actions` group moves every such pin with the other actions in one PR:

```yaml
- package-ecosystem: "github-actions"
  directory: "/"
  schedule:
    interval: "weekly"
  groups:
    github-actions:
      applies-to: "version-updates"
      patterns: ["*"]
```

## Where CI stops

- **`gh pr merge --auto` fails where repository auto-merge is off.**
- **A run that fails or queues with no step output** is checked against Actions billing first: a spending limit stops jobs from starting.
- **A Terraform plan runs on its pull request; the apply is run by a person**, never by a job a merge triggers.

**Hole:** advisories for Terraform providers and modules — metacensus/skills#13.
