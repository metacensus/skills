> A cut carries one Publish: one repository's artifact or desired state out at one version. Minutes; one-way only where a desired-state plan names a one-way step, which needs a Release. Its yes is its Release's `designed`, the Publish unlabelled, or, alone, the person's `designed` on the Publish; the agent then pushes the tag.

Fires: cutting, tagging or publishing a version; a person handing over a Publish; a release run failing; checking what a registry serves.

```
Plan → Change → Verify
```

|Kind|Survey|Served when|Credential|After|
|---|---|---|---|---|
|Library|API diff|registry serves version|CI|consumers adopt by Task|
|Image|change range|registry serves digest|CI|a deploy or apply Publish|
|Plugin or skills|change range|marketplace lists version|CI|consumers update on a version change|
|Desired state|plan|live plan empty|the person, for production|nothing: it is the change|

|Stage|Holds|⛔|⏸️|
|---|---|---|---|
|Plan|held by a Release or handed over by a person, blockers closed; commit = scope's last merge; range = scope; a named version wins, else semver, breaking = minor below 1.0.0; under a Release, the brief's version and commit; survey: notes, the kind's survey and what comes after, what the tag starts|alone, until its yes; agent-started, no Release; a stray PR|tag on another commit; alone with a one-way plan; under a Release, brief disagrees|
|Change|the yes: the Release's `designed`, or the lone Publish's own; the agent pushes the tag; the kind's credential publishes, a transient failure rerun|no yes; a failure a rerun does not fix|·|
|Verify|served as its kind says, read with no cache or extra credentials; notes on the GitHub Release; record; close; a hand cut read back by its carrier|another digest, or none|·|

Each stage checks first whether it is done, a tag already on the commit resuming at Change's run; an unserved version is waited on in one bounded loop; each comment is the next stage's intent; one session doing both posts one `Change · Verify` comment.

⚠️ Never re-tag or overwrite a served version: a new Publish retires it.
