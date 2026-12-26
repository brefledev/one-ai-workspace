# Workspace Rules

This folder is the shared home base for projects, notes, plans, skills, and decisions. Every AI tool pointing here follows these same rules.

Edit `AGENTS.md` when rules change, or edit `skills/<name>/SKILL.md` when shared skills change. If Node.js is installed, run `node scripts/workspace.mjs sync` to update `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/workspace.mdc`, and synced skill mirrors under `.agents/skills/` and `.claude/skills/`. Without Node.js, copy updated rules into `GEMINI.md` by hand so every tool reads the same text.

## Core Rules

1. **The owner has final say.** Proposals, drafts, and notes stay provisional until the owner approves them.
2. **Read context before acting.** At the start of each session, read `ME.md`, `NOW.md`, and `TOOLS.md`. When working on a specific project, open `projects/<project>/STATUS.md`. For repeatable tasks, check `skills/README.md` first.
3. **Keep codebases in separate folders.** Store plans, notes, links, decisions, and status here. This workspace itself can be a Git repository, and every website or software codebase belongs in its own separate folder or Git repository outside this workspace (for example `~/Code/<project>`), linked from `projects/<project>/STATUS.md`. Never nest another `.git` repository inside a subfolder of this workspace, and keep build folders (`node_modules/`, `dist/`, `.venv/`) out of here.
4. **Keep `NOW.md` short and current.** `NOW.md` holds active work only: the item, owner, current status, next concrete step, and a link to its project file. Keep it at or under 80 lines (hard cap: 100 lines and 10,000 characters). Move finished work to `Recently Finished`, and drop entries older than 7 days while keeping details in the project's `STATUS.md`.
5. **Save progress where the next tool can find it.** After a decision, milestone, or status change, update the project's `STATUS.md` and the matching line in `NOW.md` (see `skills/session-handoff/SKILL.md`). When you add, change, pause, or check a recurring schedule in any app, update its row in `routines/README.md` with the check date.
6. **Plan before big edits and ask before risky actions.** Show a short plan before editing many files or reorganizing folders. Get a clear yes before pushing to a public repository, publishing a website or post, sending email or messages, spending money, changing account permissions, or deleting files.
7. **Separate verified facts from guesses.** Never invent file paths, quotes, numbers, links, or command results. Say "I don't know" when information is missing and label assumptions clearly.
8. **Follow safe Git habits.** When this folder uses Git, check `git status` and fetch or pull before editing. Make small commits with clear plain-English messages. Never force-push or rewrite shared history. Never discard uncommitted edits without the owner's explicit yes.
9. **Respect `private/` and stay clear of secrets.** Leave files inside `private/` alone unless the owner names a specific file to read. Never commit anything inside `private/` except `private/README.md`. Never paste passwords, API keys, tokens, or recovery codes into notes, chat replies, or Git. Keep sensitive files outside any folder an AI tool can open, since written rules rely on model compliance unless blocked by app permissions.
10. **Check your work before saying "done."** Open modified files, run relevant checks (`node scripts/workspace.mjs check` when Node.js is available), and state what you verified plus anything you could not check.
11. **Check `TOOLS.md` before guessing.** Look at `TOOLS.md` to see which apps, connectors, accounts, and command-line tools are verified, reported, or off-limits. Never claim a tool or connection is available without checking.
12. **Write in plain English.** Lead with the answer or result. Skip filler and technical jargon unless the owner asks for detail.

## Folder Map

| Folder | What goes here |
|---|---|
| `projects/` | One subfolder per active project, each with a `STATUS.md` and links to any external code repo. |
| `skills/` | Reusable step-by-step `SKILL.md` recipes shared across AI tools, plus an optional index of existing external skills. |
| `routines/` | Cross-app schedule tracker (`routines/README.md`) and recurring routine prompts across all AI tools and schedulers. |
| `inbox/` | Quick notes, voice-memo transcripts, meeting dumps, links, and rough ideas to sort later. |
| `notes/` | Reusable reference notes you want across multiple projects. |
| `archive/` | Finished or shelved projects and old notes kept out of active clutter. |
| `private/` | Off-limits personal files, ignored by Git by default. Keep secrets elsewhere. |
| `local/` | Heavy local files (PDFs, videos, exports, datasets), ignored by Git. |
| `expansions/` | Optional idea guides the AI can suggest and help set up when they fit your workflow. |

## Memory and Optional Add-Ons

- **Memory default:** Let each AI app use its built-in memory for app-specific habits, and save shared facts in `ME.md`, `NOW.md`, and `projects/`. If the owner enables a `memory/` folder (`expansions/shared-memory.md`), read `memory/MEMORY.md` at session start.
- **Helper roles:** If the owner enables a `roles/` folder (`expansions/helper-roles.md`), follow the active role's `CHARTER.md` and log runs in its rolling `ACTIVITY.md`.
- **Creating a new code project:** When the owner asks to start a software or website project, create the code repo in a separate folder outside this workspace, create `projects/<project>/STATUS.md` here with the external path and repo URL, and add one line to `projects/README.md` and `NOW.md`.
