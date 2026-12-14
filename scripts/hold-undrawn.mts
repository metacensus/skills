#!/usr/bin/env node
/* A Stop hook a person registers in their own settings; the plugin registers none. README § The
 * undrawn-reply hook holds its install, its log and its removal.
 *
 *   node hold-undrawn.mts <log> [--log-only]
 *
 * It holds a turn-ending reply once when the reply is long, puts several things judged by eye before
 * the person with an ask, and nothing in the turn is drawn. It stays silent when the prompt named a
 * form and when the reply shows an issue tree, where an outline is due and not a figure. Every Stop
 * appends one JSON line to <log>; `--log-only` keeps the log and never holds.
 *
 * It reads stdin and the session's transcript, and writes <log> alone. Importing it runs nothing. */
import { appendFileSync, readFileSync, realpathSync } from "node:fs";

/** A reply under this many words is never held. */
export const MIN_WORDS = 150;
/** Distinct things judged by eye a held reply names. */
export const MIN_LOOKS = 3;
/** Issue-tree words at which a reply is an issue tree. */
export const MIN_TREE = 3;

/** The person named the form, so the turn's form is theirs. */
export const NAMED_FORM =
  /\b(draw|show me|give me|visuali[sz]e|sketch (?:it|this|that|them|out)|mock[- ]?up|storyboard|screen ?shot|as an? (?:outline|table|diagram|figure))\b|human-output/i;
export const DRAW_TOOL = /(show_widget|publish_files|publish_version|edit_version)$|^SendUserFile$/;
/** Things a person judges by eye: a system's parts, or a surface's look. */
const LOOK =
  /\b(architecture|services?|hosts?|routes?|edge|boundar(?:y|ies)|layout|diagram|shapes?|colou?rs?|header|screens?|mobile|viewport|nodes?|box(?:es)?|pill|icons?|border|outline|rail|sidebar|nav|\d+ ?px)\b/gi;
const TREE = /\b(initiatives?|epics?|milestones?|sub-?issues?)\b/gi;
const ASKS = /\?|\brecommend\w*|\bmy pick\b|\bi(?:'d| would) (?:go|pick|choose)\b|\bwhich\b/i;
const FENCE = /```[^\n]*\n[\s\S]*?```/g;

export type Measure = { words: number; looks: string[]; tree: number; ask: boolean };

export function measure(reply: string): Measure {
  const prose = reply.replace(FENCE, " ");
  const looks = [...new Set((prose.match(LOOK) ?? []).map((w) => w.toLowerCase().replace(/s$/, "")))];
  const words = reply.split(/\s+/).filter(Boolean).length;
  return { words, looks, tree: (prose.match(TREE) ?? []).length, ask: ASKS.test(prose.slice(-600)) };
}

export const undrawn = (m: Measure, minWords = MIN_WORDS, minLooks = MIN_LOOKS, minTree = MIN_TREE) =>
  m.words >= minWords && m.looks.length >= minLooks && m.ask && m.tree < minTree;

const reason = (m: Measure) =>
  `Hold this reply; the person has not read it. It puts ${m.words} words on ${m.looks.slice(0, 4).join(", ")} in front of them to judge, and nothing in this turn is drawn. Their next message to a reply like this has been "Please draw a visualization of the proposed architecture", "I want a way to try and visualize these things as I'm not a UI expert" and "Can you show me a screen shot?". Take it as said now. Draw it in this turn (visualize \`read_me\`, then \`show_widget\`; an artifact for several screens): a system as boxes and arrows on what runs today, each change marked on it; a look or a screen as each option rendered where it sits in the real thing. Under it, at most three lines: what to look at, and the one question. That message is the one they read. Every term in it is one they have used here or a standard one. If one short answer was all they asked for, send the same reply again.`;

/** The turn's prompt, and whether a tool in the turn drew; `drew` is null when the transcript cannot be read. */
function turn(transcript: string): { asked: string; drew: boolean | null } {
  let asked = "";
  let drew = false;
  try {
    for (const line of readFileSync(transcript, "utf8").split("\n")) {
      if (!line.includes('"user"') && !line.includes('"tool_use"')) continue;
      const e = JSON.parse(line);
      const content = e.message?.content;
      if (e.isSidechain || e.isMeta || !content) continue;
      const blocks = typeof content === "string" ? [{ type: "text", text: content }] : content;
      if (e.type === "user" && !e.toolUseResult) {
        const text = blocks.map((b: { text?: string }) => b.text ?? "").join("\n");
        if (text.trim()) [asked, drew] = [text, false];
      } else if (e.type === "assistant") {
        drew ||= blocks.some((b: { type: string; name?: string }) => b.type === "tool_use" && DRAW_TOOL.test(b.name ?? ""));
      }
    }
    return { asked, drew };
  } catch {
    return { asked, drew: null };
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  const [log, flag] = process.argv.slice(2);
  const stop = JSON.parse(readFileSync(0, "utf8"));
  const m = measure(stop.last_assistant_message ?? "");
  const { asked, drew } = turn(stop.transcript_path ?? "");
  const asked_form = NAMED_FORM.test(asked);
  const after_hold = !!stop.stop_hook_active;
  const held = !after_hold && drew === false && !asked_form && undrawn(m);
  const blocked = held && flag !== "--log-only";
  appendFileSync(log, JSON.stringify({ at: new Date().toISOString(), session: stop.session_id, ...m, asked_form, drew, after_hold, held, blocked }) + "\n");
  if (blocked) console.log(JSON.stringify({ decision: "block", reason: reason(m) }));
}
