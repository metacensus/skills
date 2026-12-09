> A ship carries one Release, used only where needed, a lone Publish going to `sdlc-cut`: its Publishes, then its deploys, in one go, checked cold before and after. Hours; it rests only before a Publish, between Publishes and deploys, or after Verify. Started by `sdlc-campaign` or a person once its Publishes' work has merged: its delegator, who accepts it.

Fires: shipping, deploying or launching to production; a Release ready to go out.

```
Plan → ⛔ yes → Change → Verify
```

|Stage|Holds|⛔|🛑|
|---|---|---|---|
|Plan|work merged; Publish order; each scope and `sdlc-cut` survey (pending behind a consumer Task); deploys, non-production first, a root's apply a Publish, one one-way step at most, last; soak in the Done when, none for a static site or stateless redeploy; exposure settled before `plan-check`, from the Rollout (not greenfield reads live), else asked, live until answered; greenfield has no one-way step; rollback target from live; every state safe; live reads first, independent ones together; `plan-check` passes|until the yes, `designed`|needs a Rollout|
|Change|a cut per Publish, downstream once upstream is served; then each deploy as a PR, live re-read first; production applied by the person|failure|·|
|Verify|`live-check` passes after the plan's soak; record: environment, asset, version, digest; each Done when box ticked against the record; `deviated` for any departure from the first yes; close|escalate: the person, row by row; fail: Failure|·|

The delegator applies `designed` on the Release, given on each survey, each environment's diff and any one-way step with its precondition, quoting the person. Under a Rollout carrying the person's `designed`, `sdlc-campaign` gives a Release with no one-way step its yes. One-way: no rollback undoes it, such as a destructive migration or a removed API; never a Publish of code.

## Failure

|When|Then|
|---|---|
|nothing served|rest; Plan again|
|anything served|⛔ roll back or fix forward, both prepared; nothing deployed: fix forward|
|rolled back|**not planned**|
|fixed forward|Plan again, a new yes, `deviated`|
|failing verdict accepted|**completed** + `deviated`|
