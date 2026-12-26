<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg" />
  <img alt="one-ai-workspace — One shared plain-text project folder for Claude, Codex, Gemini, Hermes, and Grok" src="assets/banner-dark.svg" width="100%" />
</picture>

# one-ai-workspace

Open a new AI chat and you are back to explaining what you are working on, how you like things written, and what you finished yesterday.

Keep that information in one folder. Give your AI access to it. Pick up where you left off across any coding agent, desktop app, or mobile chat.

Keep plans, notes, skills, routines, decisions, and progress here. Keep each website or app in its own separate folder outside this workspace and link to it from the project's status note.

## Works with every major AI tool

| Category | Supported tools | How it reads this folder |
|---|---|---|
| **Coding agents & desktop apps** | Claude Code, OpenAI Codex, Gemini CLI, Antigravity, Hermes Agent, Grok Build, GitHub Copilot, Cursor, Windsurf, VS Code | Opens the folder directly and reads `AGENTS.md`, synced tool pointers, and `skills/` |
| **Chat, web & mobile assistants** | ChatGPT, Claude (web/desktop/mobile), Gemini, Grok / Grok Bot, Meta Muse, or any AI chat | Attach `ME.md`, `NOW.md`, and `STATUS.md` — or connect a private GitHub repo |

## Get started in two minutes

### Step 1: Get your own copy

- **Easiest (no GitHub account needed):** Click **Code → Download ZIP** on GitHub, unzip it into a folder you want to keep (for example `~/Documents/my-workspace`), and open that folder in your AI app.
- **If you use GitHub:** Click **Use this template → Create a new repository**, set visibility to **Private** (recommended so your personal notes stay private), and clone it to your computer.

### Step 2: Paste one prompt into your AI

**Using a chat that cannot open folders (ChatGPT, Claude web, Grok Bot, Meta Muse, or mobile)?** Attach `SETUP.md`, `AGENTS.md`, `ME.md`, `NOW.md`, `TOOLS.md`, and `projects/README.md` to the chat, then paste the same prompt below. Your AI can interview you and hand back ready-to-save text for each file. Whenever you switch to another web or mobile chat without live folder access later, attach your updated `ME.md`, `NOW.md`, and current project `STATUS.md`.

Open your AI app in this folder and paste:

> Read `SETUP.md` and set up this workspace with me. First, check what you can access here: my current AI memory settings, any existing skills or reusable prompts, any scheduled tasks or routines, recent sessions from the past 45 days (if available), connected GitHub repositories, and any tools or apps already in use (such as Obsidian or a task board). Tell me what you could and could not inspect, then ask me the setup questions in plain English, including which coding agents and everyday AI assistants I use (such as Claude Code, Codex, Gemini CLI, Antigravity, Hermes Agent, Grok Build, ChatGPT, Grok Bot, Meta Muse, Copilot, or Cursor). Based on what you find and my answers, fill out `ME.md`, `NOW.md`, `TOOLS.md`, `routines/README.md`, and my first project folder, help me decide whether to consolidate existing skills into `skills/` or index them where they live, suggest active code repos worth linking from `projects/`, and propose whether shared `memory/` or specific ideas in `expansions/` fit my workflow now. Confirm my picks before enabling add-ons or changing external settings, check that all links and rules match, and tidy up the starter instructions when we finish. Ask before making any external or public changes.

**Want your coding agent to fetch this repo for you first?** Paste this prompt into Claude Code, Codex, Gemini CLI, Antigravity, Hermes Agent, Grok Build, or Cursor:

> Use `https://github.com/brefledev/one-ai-workspace` to set up my personal AI workspace on this computer (keep it local or in a private repo, never public). Read `SETUP.md`. First ask whether I want to create a new folder (and what name and location I want for it) or locate and organize my existing Claude, Codex, Hermes, Gemini, or Obsidian working folder without overwriting my files. Check what you can access (my current AI memory settings, existing skills, scheduled tasks or routines, recent sessions from the past 45 days if available, connected GitHub repos, and existing tools like Obsidian), tell me what you could and could not inspect, and ask me the setup questions in plain English. Fill out `ME.md`, `NOW.md`, `TOOLS.md`, `routines/README.md`, and my first project folder, help me either move existing skills into `skills/` or index them in `skills/README.md`, suggest active repos to link from `projects/`, propose whether shared `memory/` or specific ideas in `expansions/` fit my workflow now, verify everything matches after I confirm, and tidy up the starter instructions. Ask before making any external or public changes.

No Node.js or Git is required. Every core file is plain Markdown. If you have Node.js (20+ LTS) and Git installed, setup can also turn on optional automated checks that catch accidental mistakes before you commit.

## What is inside

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/architecture-light.svg" />
  <img alt="Folder map showing the workspace hub on the left pointing across a no-nested-git boundary to separate external code repositories on the right" src="assets/architecture-dark.svg" width="100%" />
</picture>

```text
one-ai-workspace/
├── AGENTS.md           # Shared instructions for your AI tools
├── CLAUDE.md           # Pointer so Claude Code loads AGENTS.md
├── GEMINI.md           # Synced copy for Gemini CLI and Antigravity
├── .cursor/rules/      # Optional pointer for Cursor compatibility
├── ME.md               # Short profile: who you are, writing style, boundaries
├── NOW.md              # This week's focus card (capped at 80-100 lines)
├── TOOLS.md            # What apps and accounts are connected vs. off-limits
├── SETUP.md            # Setup interview your AI runs once to customize your folder
├── projects/           # One subfolder per active project, each with STATUS.md
├── skills/             # Shared reusable SKILL.md recipes + optional external skills index
├── routines/           # Cross-app schedule tracker and recurring routine checklists
├── inbox/              # Quick dump folder for voice notes, links, and rough ideas
├── notes/              # Reusable reference notes across projects
├── archive/            # Finished or shelved projects moved out of active view
├── private/            # Off-limits folder (ignored by Git; keep secrets elsewhere)
├── local/              # Heavy local files like PDFs or videos (ignored by Git)
├── expansions/         # Optional idea guides your AI can recommend and wire up
├── assets/             # Light and dark README graphics (pure SVG, zero scripts)
└── scripts/            # Optional zero-dependency checker and sync script (Node.js)
```

## One job per file

| File / Folder | Question it answers |
|---|---|
| `AGENTS.md` | How should every AI behave in this folder? |
| `ME.md` | Who am I, and how do I want you to write and work with me? |
| `NOW.md` | What is on my plate this week, and what needs my decision? |
| `TOOLS.md` | Which apps, connectors, and tools are allowed vs. off-limits? |
| `projects/<name>/STATUS.md` | Where did this specific project stop, what was decided, and where does its code live? |
| `skills/` | Which repeatable procedures can any AI reuse instead of starting from scratch? |
| `routines/` | Which recurring tasks run across all my AI apps, when do they run, and when were they last checked? |

## Test the cross-tool loop

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/handoff-loop-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/handoff-loop-light.svg" />
  <img alt="Three-step cross-tool handoff loop: wrap up in AI 1, save to NOW.md and STATUS.md with safety checks, and continue immediately in AI 2" src="assets/handoff-loop-dark.svg" width="100%" />
</picture>

At the end of a work session, tell your first AI:

> Save where we left off using `skills/session-handoff/SKILL.md`: update this project's `STATUS.md` and `NOW.md` so another AI tool can pick right up.

Then open a second AI tool in the same folder and ask:

> Where did I leave off, and what should I do next?

It should name your latest decision, give the next concrete step, and point to the exact project file. (If the second tool is a web chat without live folder access, attach `NOW.md` and that project's `STATUS.md` first.)

## Day-1 core vs. optional expansion ideas

Start with the core root files, `projects/`, `skills/`, `routines/`, `inbox/`, `notes/`, `archive/`, `private/`, and `local/`. Everything in [`expansions/`](expansions/README.md) is an optional idea your AI can propose during setup (or later) when it matches how you work:

| Idea Guide | Turn it on when you want to... |
|---|---|
| [Separate Code Repos](expansions/separate-code-repos.md) | Spin up a new software or website repo outside this folder and link it from its project note. |
| [Shared Memory](expansions/shared-memory.md) | Add a tiny `memory/` folder shared across multiple AI tools alongside native tool memory. |
| [Session Hooks](expansions/session-hooks.md) | Auto-load `NOW.md` at session start in desktop AI apps without reminding the model. |
| [Obsidian Mode](expansions/obsidian.md) | Browse and edit this exact folder inside Obsidian with zero required plugins. |
| [Git Safety Guard](expansions/git-safety.md) | Block leaked API keys, huge files, nested `.git` folders, `private/` commits, and `NOW.md` bloat before every commit. |
| [Sync and Mobile](expansions/sync-and-mobile.md) | Push to a private GitHub repo so phone and web AI assistants can read your latest `NOW.md`. |
| [Backups and Restore](expansions/backups-and-restore.md) | Back up gitignored folders (`private/`, `local/`) and rebuild your setup on a new laptop fast. |
| [Two-Model Review](expansions/two-model-review.md) | Have one AI model draft or build and a second model review the saved files with fresh eyes. |
| [Scheduled Routines](expansions/routines.md) | Add a 5-minute morning check-in, weekly inbox cleanup, and cross-app schedule audit on top of `routines/`. |
| [Helper Roles](expansions/helper-roles.md) | Create reusable `roles/` with plain-English charters and rolling activity logs. |
| [Kanban Board Mirror](expansions/kanban-board.md) | Mirror `NOW.md` onto Trello, Linear, or GitHub Projects without keeping two separate lists. |
| [Proof of Work](expansions/proof-of-work.md) | Check AI claims against real files and test rules with deliberate failing cases. |

## Optional automated checks (Node.js 20+ LTS)

The template ships with `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/workspace.mdc`, and starter skills already synced to `AGENTS.md` and `skills/`. If you have Node.js installed and want automatic guardrails:

```bash
# Run workspace checks (works with or without Git)
node scripts/workspace.mjs check

# Re-sync tool instruction files and skills after editing AGENTS.md or skills/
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
