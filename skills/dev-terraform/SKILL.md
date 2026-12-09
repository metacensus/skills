---
name: dev-terraform
description: How to write and operate Terraform — roots and state, modules, plan-time knowability, secrets, least privilege, Kubernetes, and terraform test. Trigger when writing or reviewing Terraform or OpenTofu (`.tf`, `.tftest.hcl`, `.tfvars`), a module, root, backend or environment layout, a terraform test, or the scripts that run them, and before any plan, apply, import or destroy.
---

## Done is an empty second plan

A change is finished when `terraform plan -detailed-exitcode` exits 0 right after the apply. Anything that plans again on its own — a perpetual diff, a TTL-deleted Job, a server-side default — is a bug, fixed at its cause, commented where it is fixed, and pinned by a test.

## A root per blast radius

- **One state per environment.** Staging work never shares a lock, a plan, or an apply with production. Cluster-wide pieces live in one root, each environment's workloads in another, never both in one state reached by `-target`, which is for recovery, not routine deploys.
- **A root needs only the credentials of what it manages.** A piece that needs another provider's credentials lives in that provider's root and hands its result over, so a local or test run of this root needs none — and a test fails if this root's lock file ever gains that provider.
- **A cross-root read checks what it got.** `terraform_remote_state` carries a `lifecycle.postcondition` whose message names the command that fixes it, and the consumer types the payload as a strict object.
- **A handshake across roots hashes what was applied**, the applied resource's attribute, never the local file it came from, so a failed apply cannot publish the new value.

## One file names the environment

- **The backend file selects everything else.** `envs/<env>.<backend>.tfbackend` (for example `.s3.tfbackend`) derives the tfvars file, `var.environment`, and the kube context, which reaches the Kubernetes and Helm providers as a variable; they ignore `KUBECONFIG`. `<env>` is an app environment such as staging, or the cluster for a cluster-scoped root.
- **A guard refuses before anything runs** when they disagree: a state key other than `<root>/<env>.tfstate`, the wrong kube context, or, in a shared environment's run, any `terraform.tfvars` or `*.auto.tfvars`, which every run — `terraform test` included — loads silently. Per-environment values go in `envs/<env>.tfvars`, personal ones in `TF_VAR_*`.
- **The guard runs in every mode.** A run with no backend configured refuses a production context outright rather than skipping the check.

## Preflight before plan, apply, import or destroy

- **The identity is live** and is the one the root's environment names, read with the cloud's own whoami call, and the [guard](#one-file-names-the-environment) passes with the environment's backend file and variables loaded.
- **Plan output is read whole**: `plan -out=tfplan` runs with its exit code visible and `terraform show tfplan` reads it, never through a pipe that hides the status or truncates.
- **A lock's holder, operation and age are read** from the lock error before `force-unlock`, and the holder's run has ended.
- **An agent runs alone:** login and identity reads, `init`, `validate`, `fmt`, `plan` in a non-production root, and the lock read. A person's go-ahead covers `apply`, `import`, `destroy`, `force-unlock`, and any production plan holding a sensitive value, since `tfplan` writes it in cleartext.

## Apply the plan that was reviewed

`plan -out=tfplan`, then `apply tfplan`. Never `-auto-approve` a fresh plan. Every root applies the same way; a root that prompts while another auto-approves trains operators to stop reading.

`tfplan` is as secret as state — every variable's value in cleartext, `sensitive` ones included — and is deleted after its apply. A read-only plan of shared state takes `-lock=false`.

**Drift shows in the next plan**, a pull request's or the one before an apply, as a change the diff did not make. The person who runs the apply, never a job a merge triggers ([dev-ci-github](../dev-ci-github/SKILL.md#where-ci-stops)), settles it before applying: the code adopts it, or the apply reverts it. No schedule plans between applies.

## One source per version

- **Terraform and tflint versions come from committed files** (`.terraform-version`, `.tflint-version`), read by make and CI; a run whose version reads empty refuses to start.
- **Modules declare floors, roots lock.** A reusable module states `>=` for Terraform and each provider; only a root pins, through its committed `.terraform.lock.hcl` holding every platform's hashes, and tests run under that lock. A module's `required_version` floor covers every feature it and its tests use — cross-variable validation needs 1.9, `mock_provider` 1.7, `override_during` 1.11.
- **Each image tag and chart version lives once, in the root.** A module default that duplicates it, or a script that hard-codes it, drifts. A value make or a script reads out of HCL is pinned by a test that fails when it moves.
- **Images are pinned to immutable tags.** A moving tag runs only with `image_pull_policy = "Always"`, and a test keeps it out of production.
- **One generation of each resource type.** New resources use the versioned types (`_v1`, or `_v2` where that is the current API); never mix `kubernetes_deployment` and `kubernetes_deployment_v1`. The provider supports no cross-type `moved`, so migrating an existing resource takes a `removed` block with `destroy = false` plus an `import`, and a plan showing no replacement.

## A module's interface is its contract

- **Validation states the invariant and the consequence**: "an empty pod_selector would admit the proxies to every pod". Cross-variable validation names the offending key. Validations mirror what the workload refuses at start, so a bad value fails at plan, not in a crashloop.
- **Preconditions check live state** a variable describes — a StorageClass's reclaim policy against the stated one.
- **Anything another module must match is an output.** Labels, namespace names, and selectors a caller must carry are exported, never repeated as string literals in two modules.
- **No dead inputs.** An attribute the module ignores is removed; tflint cannot see unused object attributes.
- **Swappable implementations share one output type.** Each profile module emits the same typed object; the root selects with `count` and `one(module.x[*].out)`, and Terraform configures every profile's provider even at `count = 0`.
- **`depends_on` only for edges Terraform cannot see**, each with a comment. Never on a module that reads data sources: it defers every read to apply.

## Know everything at plan time

- **Build identifiers from names, not attributes.** ARNs in policies are composed from names in `locals`, so policies render at plan; a test overrides the attribute and asserts it appears nowhere.
- **Adopt hand-made resources with `import` blocks** that use the same `locals` name as the resource.
- **Server-assigned IDs are looked up, not hard-coded.** A data source lists them and a small pure module matches each managed object independently, so an unmanaged neighbour never breaks the plan.
- **CRDs a `kubernetes_manifest` needs are installed before plan**, out of band, from versions single-sourced with the charts.

## Stateful things survive mistakes

- **Anything holding data, an audit trail, or an address referenced outside the repository** gets the provider's deletion protection where one exists, because the API enforces it even after its block is deleted. Otherwise it gets `lifecycle { prevent_destroy = true }`, a literal that only a code change unlocks and that stops guarding once the block is removed. A protection set from a variable names, in the variable's description, the command that unlocks it, which runs on a person's go-ahead for that apply.
- **Replaceable things replace before destroying**: `name_prefix` plus `create_before_destroy` on node groups, parameter groups, and content-hashed ConfigMaps.
- **A rename ships with `moved` blocks**, so the plan shows a move, not a destroy and a create.
- **`replace_triggered_by` where a binding follows an instance**, not a name — an access entry bound to a role's unique ID.
- **Pin only the version that must not move.** A managed database takes its major version, so automatic minor upgrades never plan a downgrade.
- **Audit logs are versioned, retained for a stated period, and locked** against deletion.

## Secrets stay out of state and logs

- **Prefer provider-managed secrets** (`manage_master_user_password`) so the value never enters state; old state versions expire, because they hold whatever did.
- **The state store is private, versioned, encrypted, and readable only by operators**: created once by hand, then imported.
- **A credential is stored alone and composed at runtime**: `DATABASE_PASSWORD` from a Secret, then `DATABASE_URL` built from `$(DATABASE_PASSWORD)`.
- **An env var named like a credential comes from a Secret**, never a literal `value`, and a test walks every container to hold it.
- **Scripts read single fields** (`-field=username`), never print a whole credential response; kept Job logs ship to the log store. A lint enforces it, and an exemption carries the lint's own marker with a reason (`# <lint>: allow <reason>`).
- **Generated passwords substituted unencoded into a URL** use `special = false`.
- **Shell lives in `.sh` or `.tftpl` files**, not heredocs, so shellcheck and the lint can read it.

## Least privilege, stated in the trust

- **CI trust pins the immutable subject** (`repo:<owner>@<id>/<repo>@<id>`), the audience, and the ref, validated by regex: the ref sits in `sub` for a branch job, and in the `ref` claim for a job that declares an `environment`, whose `sub` names the environment instead. Stricter still, two roles a workflow can assume differ by a claim (`job_workflow_ref`, `environment`) rather than share one subject.
- **A permission split by resource carries the condition each needs** — instances by tag, documents by name.
- **No wildcard roles.** A `*/*/*` ClusterRole or a policy that can rewrite its own ACLs is root by another name.
- **Every argument whose default costs money or weakens security is set**: on AWS, IMDSv2 required with hop limit 1 (`http_tokens = "required"`, `http_put_response_hop_limit = 1`) keeps pods off the node's role; the hop limit alone leaves IMDSv1 open, and hostNetwork pods reach it either way. A controller that discovers its VPC or region from IMDS is given them in its values.

## Kubernetes through Terraform

- **NetworkPolicy admits by namespace and pod and port**: the namespace by the API-set `kubernetes.io/metadata.name` label, AND a pod label, on named ports. Default-deny is one shared module, tested once.
- **A pod restarts when a file it reads at start changes**: a checksum annotation, or a content hash in the ConfigMap's name. Never `sub_path` for a file that changes; it never refreshes.
- **Certificates renew before expiry**: `early_renewal_hours` on every leaf.
- **Selector labels are separate from labels** and never carry a version; selectors are immutable.
- **Setup Jobs are kept** — no `ttl_seconds_after_finished`, or the next plan recreates them — and are re-runnable: describe before create, tolerate only the specific duplicate error, start workflows with a fixed ID. The version they set up is in the Job's name.
- **A restart-only role** is a per-Deployment Role plus a ValidatingAdmissionPolicy admitting only the `restartedAt` change.

## terraform test

- **`mock_provider` by default**; the real provider with fake credentials only where rendering needs it (`aws_iam_policy_document`), with `skip_credentials_validation`, `skip_requesting_account_id` and `skip_metadata_api_check` set and every remote call overridden.
- **`command = apply` to reach computed values**, and `override_resource` to pin random values so a test asserts the literal appears in no pod spec, ConfigMap, or output.
- **A test pins each default it relies on** with `nullable = false` and `variable = null`, since `TF_VAR_*` reaches `terraform test`.
- **Every validation has an `expect_failures` run**; fixtures for malformed inputs live in their own file.
- **A run that stays at `command = plan` sets `override_during = plan`** on the overrides it needs; without it, an `expect_failures` on a condition unknown at plan fails with no hint.
- **Run names are sentences and `error_message` says why**, so a failure reads as the broken rule.
- **Assert properties, not defaults.** A test that restates a default is a change detector. Prefer a structured output over regex-parsing HCL.
- **Tests hold repository invariants** too: production never on a moving tag, roots agree on the state bucket, a root's lock never gains a provider.
- **A bug fix starts with a commit whose test reproduces it.**
- **Hand mutants prove the tests** — a flipped condition, a changed value or count — under a budget set before starting.
- **Checks that need no credentials use their own `TF_DATA_DIR`**, so an initialized remote backend never makes `validate` or `test` need credentials. CI runs them through `make`, per dev-ci-github.
- **`fmt -check -recursive`, and `tflint --recursive` with `--config` at an absolute path**: without `-recursive`, fmt skips subdirectories; without `--config`, each module lints on tflint's defaults.

## Teardown fails closed

Teardown is a staged, re-runnable make target: delete in the order controllers need to clean up what they made, wait on everything, and refuse to delete a CRD while any instance of it remains. A README runbook that an operator must follow by hand marks a step not yet automated.
