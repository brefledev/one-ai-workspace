# Session Hooks (Auto-Load `NOW.md`)

Written rules in `AGENTS.md` tell an AI to read `NOW.md` when a chat begins. Most of the time it obeys; sometimes a fresh or busy session skips straight ahead.

Desktop coding agents that support **lifecycle hooks** let you run a tiny local script automatically when a session starts so `NOW.md` loads into context without reminding the model.

## How different apps handle startup hooks

Each app uses its own hook config format inside your workspace (check your app's current docs before enabling, since hook schemas evolve):

| App | Config file | Supported startup event |
|---|---|---|
| **Claude Code** | `.claude/settings.json` | `SessionStart` (prints `NOW.md` or returns JSON `hookSpecificOutput.additionalContext`) |
| **Codex** | `.codex/hooks.json` or config hooks | `SessionStart` (keep `NOW.md` short so output stays well under default context limits) |
| **Antigravity** | `.agents/hooks.json` | `SessionStart` (returns camelCase protojson `injectSteps` with `systemMessage`) |
| **Cursor** | `.cursor/hooks.json` | `sessionStart` (returns JSON with `additional_context`) |

Hosted web or mobile assistants (such as ChatGPT, Claude web, Grok Bot, or Meta Muse) cannot run local shell hooks. For those tools, use `expansions/sync-and-mobile.md` so they fetch pushed `NOW.md` from a private GitHub repo.

## Keep startup hooks safe

- **Cap injected size:** Stop pasting the file body if `NOW.md` ever grows past 10,000 characters; print a one-line pointer asking the AI to open `NOW.md` directly.
- **Test with a live edit:** After turning on a hook, add a concrete dated test line to `NOW.md`, open a brand-new chat in that app, and ask what needs your decision today. Confirm it cites your new line without being asked to open the file.
- **Keep hooks optional:** Everything in this workspace works with plain Markdown and zero hooks if you prefer fewer moving parts.
