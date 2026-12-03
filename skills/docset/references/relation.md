# Keeping a set in agreement

Finds the sets that no longer honour [the set's rules](../SKILL.md#a-set-and-its-members) and repairs them, without moving anything between sets.

## Scope

The current directory and everything below it, unless the user names paths. A scope that holds any member of a set takes the whole set.

## What is out of agreement

**Ratio.** A summary over a third of its twin's words, as the mapping's `ratio` check counts them, every word counted: locked spans carry no exemption.

**Drift.** Members that no longer say the same thing. The last commit that touched them together is a good first guess at when they last agreed; `git diff <that commit> -- <file>`, uncommitted edits included, shows what moved since.

Which member moved hints at the repair; read what changed before trusting it. An AI file that moved alone usually leaves its summary and pane stale, unless the edit sits below the summary's level. A pane can outlive the heading or claim it illustrates. Edits to several members may be one thought, and a set that never shared a commit may already agree. A summary that moved alone is usually a person tuning; where their intent is in play, ask. Never carry a summary edit into the AI file unasked: draft the change and bring it to them.

**Alignment.** A summary or pane heading that breaks [the heading rule](../SKILL.md#a-set-and-its-members).

## The rewrite

The summary is written through [`elegance`](../../elegance/SKILL.md), against what the AI file says now. Locked spans — fixed wording, definitions, quoted text — are carried verbatim when they belong in the summary. A pane is repaired in its registry, by [its rules](visual-pane.md).

## Done and reviewed

A set is done when the mapping's checks pass, each where its Where cell says, and nothing under *What is out of agreement* holds; a check with no row is done by hand, and the report says so. The [`elegance-review`](../../../agents/elegance-review.md) agent reviews the whole set.

## At scale

Across more sets than one context should carry, run this through [`parallelize`](../../parallelize/SKILL.md). A set is tight and never split. Sets group by folder, or by the document a mirrored set twins; panes sharing a registry share a steward. Contract docs — every `AGENTS.md` and `CLAUDE.md` — are hubs: their sets settle first, because every other summary is written under them.
