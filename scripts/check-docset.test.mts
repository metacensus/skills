import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";
import { docsetErrors } from "./check-docset.mts";

const fixture = (name: string) => docsetErrors(join(import.meta.dirname, "testdata", "docset", name)).errors.map(([, msg]) => msg);

test("a well-formed mapping passes", () => {
  assert.deepEqual(fixture("ok"), []);
});

test("a malformed mapping fails on each fault, naming its row", () => {
  assert.deepEqual(fixture("bad").sort(), [
    "## Notes is no section of a mapping; they are Roots, Panes, Settings, Checks",
    "## Roots row docs/extra/ has 6 cells; the section has 7 columns",
    "## Roots row docs/guides/ repeats its Root",
    "## Checks's columns are [Check, Command]; they are [Check, Command, Where]",
    '## Roots row docs/guides/: Layout is "colocated"; it is co-located or mirrored',
    '## Roots row docs/design/: Members is "*.md"; a co-located root\'s is —, a mirrored root\'s names its twinned documents',
    '## Roots row .human/: Members is "—"; a co-located root\'s is —, a mirrored root\'s names its twinned documents',
    '## Roots row docs/design/: Says is "target"; it is current, or target and where its required headings are declared',
    '## Roots row .human/: Says is "now"; it is current, or target and where its required headings are declared',
    '## Panes row docs/nowhere/ web/other.ts: Root is "docs/nowhere/"; it names a row of ## Roots',
    '## Panes row docs/design/ web/slides.ts: For is "—"; a root with several registries says which each set picks',
    '## Settings row ordering: Setting is "ordering"; it is one of renderer, order, reference',
  ].sort());
});

test("a Roots table with wrong columns is refused once, its panes not with it", () => {
  assert.deepEqual(fixture("roots-columns"), [
    "## Roots's columns are [Root, Name, Layout, Members, Address, Holds]; they are [Root, Name, Layout, Members, Address, Holds, Says]",
  ]);
});
