> A path no mapping row reaches takes the rule's line that covers it; with none, or two, it is a hole to report.

Longest glob wins; else the rule's one fitting line; else ⛔ hole.

| Check | Passes when |
|---|---|
| License text | root `LICENSE` matches |
| Exceptions, headers | say so, match |
| Manifests | license field matches |
| Forks | equal the parent's |
| Copied code | attributed |
| Dependencies | known, compatible, per `license-scan.yml` |
| Contributors, patents | per mapping |
