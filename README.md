# one-ai-workspace

Open a new AI chat and you are back to explaining what you are working on, how you like things written, and what you finished yesterday.

Keep that information in one folder. Give your AI access to it. Pick up where you left off in Claude, Codex, Cursor, Antigravity, Gemini CLI, or any desktop assistant that can read files.

Keep plans, notes, decisions, and progress here. Keep each website or app in its own separate folder outside this workspace and link to it from the project's status note.

## Get started in two minutes

### Step 1: Get your own copy

- **Easiest (no GitHub account needed):** Click **Code → Download ZIP** on GitHub, unzip it into a folder you want to keep (for example `~/Documents/my-workspace`), and open that folder in your AI app.
- **If you use GitHub:** Click **Use this template → Create a new repository**, set visibility to **Private** (recommended so your personal notes stay private), and clone it to your computer.

### Step 2: Paste one prompt into your AI

**Using a chat that cannot open folders?** Attach `SETUP.md`, `AGENTS.md`, `ME.md`, `NOW.md`, `TOOLS.md`, and `projects/README.md` to the chat, then paste the same prompt below. Your AI can interview you and hand back ready-to-save text for each file. Whenever you switch to another web chat without live folder access later, attach your updated `ME.md`, `NOW.md`, and current project `STATUS.md`.

Open your AI app in this folder and paste:

> Read `SETUP.md` and set up this workspace with me. Ask me the setup questions in plain English, fill out `ME.md`, `NOW.md`, `TOOLS.md`, and my first project folder, check that everything matches, and tidy up the starter instructions when we finish. Ask before making any external or public changes.

No Node.js or Git is required. Every core file is plain Markdown. If you have Node.js (20+ LTS) and Git installed, setup can also turn on optional automated checks that catch accidental mistakes before you commit.

## What is inside

```text
one-ai-workspace/
├── AGENTS.md           # Shared instructions for your AI tools
├── CLAUDE.md           # Pointer so Claude Code loads AGENTS.md
├── GEMINI.md           # Synced copy for Gemini CLI and Antigravity
├── .cursor/rules/      # Pointer so Cursor loads AGENTS.md
├── ME.md               # Short profile: who you are, writing style, boundaries
├── NOW.md              # This week's focus card (capped at 80-100 lines)
├── TOOLS.md            # What apps and accounts are connected vs. off-limits
├── SETUP.md            # 6-question interview your AI runs once to set up your folder
├── projects/           # One subfolder per active project, each with STATUS.md
├── inbox/              # Quick dump folder for rough notes and links; AI sorts later
├── notes/              # Reusable reference notes across projects
├── archive/            # Finished or shelved projects moved out of active view
├── private/            # Off-limits folder (ignored by Git; keep secrets elsewhere)
├── local/              # Heavy local files like PDFs or videos (ignored by Git)
├── expansions/         # Optional add-on guides to turn on later when you want them
└── scripts/            # Optional zero-dependency checker and sync script (Node.js)
```

## One job per file

| File | Question it answers |
|---|---|
| `AGENTS.md` | How should every AI behave in this folder? |
| `ME.md` | Who am I, and how do I want you to write and work with me? |
| `NOW.md` | What is on my plate this week, and what needs my decision? |
| `TOOLS.md` | Which apps, accounts, and tools are connected vs. off-limits? |
| `projects/<name>/STATUS.md` | Where did this specific project stop, what was decided, and where does its code live? |

## Test that it works

After setup finishes, work on one project with your first AI tool, record a decision in `projects/<project>/STATUS.md` and `NOW.md`, and close the chat. Open a second AI tool in the same folder and ask:

> Where did I leave off, and what should I do next?

It should name your latest decision, give the next concrete step, and point to the exact project file. (If the second tool is a web chat without live folder access, attach `NOW.md` and that project's `STATUS.md` first.)

## Day-1 core vs. optional expansions

Start with the root files and `projects/`, `inbox/`, `notes/`, `archive/`, `private/`, and `local/`. Leave everything in [`expansions/`](expansions/README.md) untouched until you want it:

| Expansion | Turn it on when you want to... |
|---|---|
| [Separate Code Repos](expansions/separate-code-repos.md) | Spin up a new software or website repo outside this folder and link it from its project note. |
| [Shared Memory](expansions/shared-memory.md) | Add a tiny `memory/` folder shared across multiple AI tools alongside native tool memory. |
| [Helper Roles](expansions/helper-roles.md) | Create reusable `roles/` with plain-English charters and rolling activity logs. |
| [Obsidian Mode](expansions/obsidian.md) | Browse and edit this exact folder inside Obsidian with zero required plugins. |
| [Scheduled Routines](expansions/routines.md) | Run a 5-minute morning check-in or weekly inbox cleanup without auto-sending anything. |
| [Git Safety Guard](expansions/git-safety.md) | Block leaked API keys, huge files, nested `.git` folders, `private/` commits, and `NOW.md` bloat before every commit. |
| [Sync and Mobile](expansions/sync-and-mobile.md) | Push to a private GitHub repo so phone and web AI assistants can read your latest `NOW.md`. |
| [Kanban Board Mirror](expansions/kanban-board.md) | Mirror `NOW.md` onto Trello, Linear, or GitHub Projects without keeping two separate lists. |
| [Proof of Work](expansions/proof-of-work.md) | Check AI claims against real files and test rules with deliberate failing cases. |

## Optional automated checks (Node.js 20+ LTS)

The template ships with `CLAUDE.md`, `GEMINI.md`, and `.cursor/rules/workspace.mdc` already synced to `AGENTS.md`. If you have Node.js installed and want automatic guardrails:

```bash
# Run workspace checks (works with or without Git)
node scripts/workspace.mjs check

# Re-sync tool instruction files after editing AGENTS.md (add --with-copilot for VS Code Copilot)
node scripts/workspace.mjs sync

# Optional (requires Git at this folder's root): run safety checks before every commit
node scripts/workspace.mjs install-hooks

# For template maintainers: run the script's own regression tests (Git tests skip if Git is absent)
node --test test/workspace.test.mjs
```

## Privacy note

Anything inside a folder you hand to an AI tool can be read by that tool. Keep passwords, banking files, tax returns, and sensitive records outside this folder. Files inside `private/` and `local/` are ignored by Git by default, so back them up separately if you put anything there.

## License

[MIT](LICENSE)
