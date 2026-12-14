# skills

General-purpose agent skills, distributed as the `metacensus` Claude Code plugin from the `metacensus` marketplace this repository also is. Nothing here names an organization's code.

Each skill is a folder under [`skills/`](skills/), its trigger in its frontmatter; each agent a file under [`agents/`](agents/), invoked by the skill that names it.

Installed, they run as `/metacensus:<skill>` and `metacensus:<agent>`. Each AI document has a human twin under [`.human/`](.human/), the same path with `.human.md`.

## Install

Per repository, so the skills load where they are wanted and nowhere else. The repository commits `.claude/settings.json` in exactly the form the CLI writes, so an install leaves it unchanged:

```json
{
  "enabledPlugins": {
    "metacensus@metacensus": true
  },
  "extraKnownMarketplaces": {
    "metacensus": {
      "source": {
        "source": "github",
        "repo": "metacensus/skills"
      },
      "autoUpdate": true
    }
  }
}
```

and ignores `.claude/settings.local.json`, where each developer keeps their own settings.

Each developer then installs once per repository, from its main checkout; its worktrees share the install. The CLI does not register a marketplace that project settings declare, so the first command registers it, in the ignored local file:

```bash
claude plugin marketplace add metacensus/skills --scope local
```

```bash
claude plugin install metacensus@metacensus --scope project
```

The plugin works offline from then on. `autoUpdate` brings each new release in the background; run `/reload-plugins` or restart to load it.

To pin a release, name its tag as the `ref` in both places the marketplace is declared: `"ref": "v0.8.0"` beside `"repo"` in the settings, and `metacensus/skills#v0.8.0` in the first command. A tag never moves, so `autoUpdate` brings nothing until the `ref` does.

This repository's gate and `dev-ci-github`'s pre-push check scan for secrets with [gitleaks](https://github.com/gitleaks/gitleaks#installing): `brew install gitleaks`.

### Auto mode

Under Claude Code [auto mode](https://code.claude.com/docs/en/auto-mode-config), the permission check trusts only the working repository and its remotes, so it refuses routine work these skills do across an organization's other repositories: filing an issue in one, linking a blocker in another. Each contributor lists the organization in `autoMode.environment` in their user settings, `~/.claude/settings.json`; the check reads no `autoMode` from project settings.

```json
{
  "autoMode": {
    "environment": [
      "$defaults",
      "Source control: github.com/OWNER and all repos under it"
    ]
  }
}
```

`"$defaults"` keeps the built-in entries, and `claude auto-mode config` shows the result. The check still runs on every call: the entry only marks those repositories as trusted infrastructure, not their actions as approved.

### The undrawn-reply hook

[`scripts/hold-undrawn.mts`](scripts/hold-undrawn.mts) is a `Stop` hook the plugin does not register. Whoever wants it adds it to their own user settings, `~/.claude/settings.json`, with the script's absolute path in a checkout of this repository:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "timeout": 10,
            "command": "node /ABSOLUTE/PATH/TO/skills/scripts/hold-undrawn.mts \"$HOME/.claude/hold-undrawn.jsonl\" --log-only"
          }
        ]
      }
    ]
  }
}
```

It measures each turn-ending reply: its words, the distinct things in it a person judges by eye, its issue-tree words, and whether it ends on an ask. The script's constants hold the thresholds. With `--log-only` it prints nothing. Without it, a reply over them is held once, with the measure and an instruction to draw, when the turn's prompt named no form and no tool in the turn drew.

Each `Stop` appends one JSON line to the file the command names: `at`, `session`, `words`, `looks`, `tree`, `ask`, `asked_form`, `drew`, `after_hold`, `held` and `blocked`. `held` is the measure's verdict and `blocked` whether the reply was in fact held; a held turn stops twice, and `after_hold` marks its second line. `asked_form` is whether the turn's prompt named a form, so it is the person's answer to the line before it in the same session. `drew` is null when the transcript cannot be read, and such a turn is never held.

```bash
jq -c 'select(.held)' ~/.claude/hold-undrawn.jsonl
```

To remove it, delete that `Stop` entry. The log is the one file it leaves.

## Changing a skill

Run `claude --plugin-dir .` from a checkout to load your working tree in place of the installed plugin. A change reaches consumers only in a release, which raises `version` in [`plugin.json`](.claude-plugin/plugin.json).

[CI](.github/workflows/ci.yml) is the gate. Its scripts need Node 22.18 or later, which runs TypeScript directly. Markdown prose is one line per paragraph; `node scripts/check-md.mts` unwraps it. A twin holds at most a third of its AI document's words, frontmatter excluded, and carries no `#` heading; `check-cells.mts` checks both.

## License

AGPL-3.0-only ([LICENSE](LICENSE)).
