> A change moves through gates to a release; a failed gate stops it, and the tag is the last gate.

Fires: writing or reviewing a workflow, Makefile target, hook, Dockerfile or release; Dependabot or vulnerability scanning.

```
Edit → Commit → Checks ─all success→ ✅ Mergeable → Tag vX.Y.Z ─CI re-run→ Publish
```

## CI runs `make`

Each check is a `make` target; `make check` is CI minus the freshness diff.

## Pinned toolchain

| Thing | Pinned by |
|---|---|
| Go, tools | `go.mod`; a binary with its sha256 in a committed file, `sha256sum -c`, never `…@v` per run |
| Generation | `GOWORK=off` + `GOTOOLCHAIN`; ⚠️ empty passes silently |
| Node | `.nvmrc`; lockfile written on Linux |
| Third-party images | digest |

## Output matches source

Generated files: `git diff --exit-code` clean. Modules: `go mod tidy` changes nothing.

## Workflow shape

Checks run in parallel; `needs:` only for a consumed output, the aggregate apart. Test runners set workers explicitly, per `dev-ui-testing`. The aggregate job is the only required check: ⛔ unless all `success`; ⚠️ skipped reads as passing.

## Vulnerabilities

| Check | Gate | Surfaced by | Fails on |
|---|---|---|---|
| Go · `govulncheck` | — | on change, nightly | a called vulnerability |
| Node · `npm audit --omit=dev --json` or `pnpm audit --prod --json` | — | on change, nightly | high+ whose advised package has a fix that is no downgrade |
| Image scan | — | nightly, weekly rebuild | high+ with a fix |
| `uses:` SHA + `# vX.Y.Z` | yes (zizmor `unpinned-uses`) | `known-vulnerable-actions` | any unpinned |
| `uv`/`pip` | — | Dependabot alerts | never |
| Terraform | — | version updates only | never |

- A push to main or merge-queue run skips its tests when a green PR run held its tree: test jobs `needs` `tree-passed.yml`, whose header holds the caller shape.
- A scan's caller filters its PR trigger by `paths` to the scan's triggers (manifests, lockfiles, Node pins, Dockerfiles, the caller's own file; `.github/**` for the actions audit; bun lockfiles and Dockerfiles only trigger, the scan does not read them); on push to main, nightly and on dispatch it runs unfiltered, so new advisories are still caught. The caller sits outside the aggregate check.
- Image: weekly rebuild, no deploy, from a `schedule:` in the repository's build workflow.
- Release ships its commit's `sha-<7>` image, never `main`: the weekly rebuild moves `main` alone (`sha-` is immutable), so the nightly scan can pass while a release carries the older image. A base-image fix reaches a release by a commit: the digest bump merges, its push builds the new `sha-`, and a release at or after that commit ships it.
- Image awaiting upstream: `.trivyignore.yaml`, `statement` + `expired_at` ≤ 90 days, still listed. `report-issue`: red nightly → `security-scan` issue; green closes it.
- Dev-only findings: reported, never fail.
- Workflows in `metacensus/skills`, called by SHA: `vulnerability-scan.yml`, `image-scan.yml`, `license-scan.yml`, `dependabot-merge.yml`, `actions-audit.yml`, `gitleaks.yml`.
- `dependabot.yml`: every ecosystem, grouped; security updates `applies-to: security-updates` + `group-by: dependency-name` (one PR across `directories:`). Generator pins (protoc, buf, ts-proto): `ignore`d (suppresses security PRs), moved by hand; alerts and nightly scan surface advisories. TypeScript majors `ignore`d until an Epic; a breaking dependency: own group.
- Auto-merge: a green security patch (`ghsa-id` set, `semver-patch`), read by `fetch-metadata` with `alert-lookup: true` and an App token or PAT, never `GITHUB_TOKEN`; "Allow auto-merge" on, aggregate check required; ⛔ language runtime, base image.
- Release-age wait: trusted publishers skip it.
- ⚠️ Where auto-merge cannot run: `security-patch` label, a person merges. ⛔ Base-image, image-digest, Go-patch PRs: an agent or person merges on green CI and image test.

## Licenses

`license-scan.yml`, every PR and nightly: ⛔ a dependency license outside the allow-list, unknown included, dev tooling too. Start from skills' default for the root license; an added id or an `osv-scanner.toml` override is a reviewed PR with its why.

## CI blocks every merge

- A ruleset sets it at each repository's creation; org admins bypass; no reviews.
- ⚠️ GitHub Free 403s private repositories until the plan allows.

## Secrets

- Private packages reach an image build as a BuildKit secret.

## Before a public push

⛔ on a `gitleaks` finding in outgoing commits or the tree; CI scans all history.

## Where each build publishes

| Build | Docker Hub | ECR |
|---|---|---|
| `main` | — | `sha-<7>`; `main` while head; pushed beside `check`, tagged after it |
| PR | — | — (amd64, loaded and tested only) |
| release | tag, short sha, `latest` | tag only |

## Release from a tag

`make release TYPE=` ⛔ on an empty result or existing tag; a package publishes on main's green CI run at the tagged commit (`verify-main-ci.yml`), ⛔ off main.

- `release`, `latest`, `help`, `hooks`: included from skills' `make/release.mk` at `SHARED_REF`; a repository adds refusals as `release-guard`.
- A Publish issue tracks the tag; its title follows.
- 🩷 Before the first OIDC publish: create the Docker Hub repository (private repo → private); publish the npm package by hand.
- A second registry copies by digest.

## Where CI stops

- `gh pr merge --auto` fails where auto-merge is off.
- ⚠️ A run with no step output: check the spending limit first.
- 🩷 Terraform: plan on the PR; a person applies.

⚠️ Hole: Terraform advisories — metacensus/skills#13.
