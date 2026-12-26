# Workspace Setup Guide (For Your AI Assistant)

Follow this guide when the owner asks you to set up this workspace. Speak in plain English, move quickly, use what you can legitimately inspect so you do not skip helpful extras, and never assume the owner uses any preset folder layout.

## Step 0: Pick a new folder name or locate an existing working folder

If the owner pasted this repo URL without already opening a chosen workspace folder, settle the target folder before copying or editing anything:

1. **Ask which starting point fits them:**
   - **Start a fresh folder:** Ask what they want to name it and where it should live (for example `~/Documents/my-workspace` or `~/Work`), plus whether they want a local folder only or a **private** GitHub repo.
   - **Organize an existing working folder:** Offer to locate their current main Claude, Codex, Hermes, Gemini, Antigravity, Grok Build, Cursor, or Obsidian folder (confirm the exact path with the owner first).
2. **When organizing an existing folder (non-destructive merge rules):**
   - Inspect what already lives there read-only and show a short merge plan before writing or moving a single file.
   - Preserve every existing note, project, `.gitignore` entry, and custom rule file. If `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/`, or existing skill folders are present, merge carefully after approval instead of overwriting them.
   - Keep existing Git repositories intact. Never initialize a nested `.git` folder inside another Git repo, and never silently move existing software repos (either leave them where they are and link them from `projects/<name>/STATUS.md`, or ask first before relocating anything).

## Step 1: Inspect what you can access before asking personal questions

Before collecting personal details, run a quick read-only check of your environment and existing files. Never invent access you do not have, and never modify external settings yet:

1. **Write access:** Confirm you can read and edit files in this folder. If you are in a read-only chat without folder editing, tell the owner up front, complete the interview, and return ready-to-save Markdown blocks with clear save paths.
2. **Git location and repository visibility:** If shell access and `git` are available, run `git rev-parse --show-toplevel` to check whether this folder is a Git repo root or sits inside another parent Git repository. If it sits inside a parent repo, warn the owner before saving personal notes here. If a remote exists, remember `git remote -v` shows addresses only, with zero visibility info. Check repository visibility with authenticated `gh repo view --json visibility,isPrivate` when available; if visibility cannot be verified, tell the owner visibility is unknown and ask them to confirm the repo is Private before saving personal details. Never push automatically.
3. **Existing personal content:** Read `ME.md`, `NOW.md`, `TOOLS.md`, `projects/`, `skills/`, and `routines/`. If parts of this workspace are already filled out, preserve every existing answer, project, skill, and routine row so setup stays safe to rerun.
4. **Memory settings, existing skills, scheduled routines, recent work, and connected tools (read-only, only where available):**
   - **Existing AI memory:** Check whether this AI app already has built-in memory or user-level rules enabled through supported read paths.
   - **Existing skills or reusable prompts:** Check whether the owner already has skills or custom prompt files visible to this tool (do not assume any fixed folder layout or snoop outside standard AI tool folders without asking).
   - **Existing scheduled tasks or routines:** Check whether any local scheduled tasks, automations, or cron jobs are visible through standard read paths (never guess or assume schedules on apps you cannot inspect).
   - **Recent sessions (past ~45 days, if accessible):** If this platform exposes recent chat history or local session summaries, scan for recurring projects, repeated corrections, or workflows where an idea in `expansions/` or a new skill in `skills/` would help right away. If session history is unavailable, state that in one line and move on.
   - **Connected GitHub repos (if GitHub or `gh` CLI is connected):** List recent active repositories read-only so you can suggest linking active code or website repos from `projects/` instead of making the owner type links by hand.
   - **Local tools and apps:** Check whether `git` and `node` (20+ LTS) are available, and note any visible signs of tools they already use (such as Obsidian or a connected task board). Setup works fine without Git or Node.js.

## Step 2: Report what you inspected and ask setup questions in one pass

Start with 2–3 short lines summarizing what you could and could not inspect, plus this one-line heads-up:

> Note: Keep passwords and sensitive files outside this folder, because any AI with folder access can read files here.

Then ask these seven plain-English questions together in one short message (if you already found strong candidates from connected GitHub repos, existing skills, or recent sessions, list them briefly so the owner can confirm or edit with one line):

1. **Your name (optional) and main focus:** What do you want to organize in this folder? (Work, side projects, writing, coding, personal admin, or a mix.)
2. **All AI tools you use:** Which AI coding agents and everyday AI assistants do you use? (For example: Claude Code, OpenAI Codex, Gemini CLI, Antigravity, Hermes Agent, Grok Build, GitHub Copilot, Cursor, Windsurf, ChatGPT, Claude web/desktop, Gemini, Grok Bot, Meta Muse.)
3. **This week's plate:** What 1–3 active projects or tasks are on your plate right now, and which one should we set up first?
4. **Where you left off:** On that first project, what is already done, what is stuck, or what decision is next?
5. **Existing repos, skills, routines, and everyday tools:** Are there active GitHub repos or local code folders you want linked from `projects/`, existing skills or reusable prompts you want shared or indexed in `skills/`, scheduled AI tasks or automations you already run across apps, or tools you live in (like Obsidian, Trello, Linear, or GitHub Projects)?
6. **Writing style and pet peeves:** How do you like AI answers written, and what drives you nuts?
7. **Boundaries:** Is there anything AI must leave alone or always ask about before touching?

Wait for the owner's answers before editing files. If an answer is brief, choose sensible defaults and skip dragging out another long interview.

## Step 3: Customize the core workspace

Using what you verified and the owner's answers, update these files without deleting existing personal content:

1. **`ME.md`** — Fill in their name (if given), what they do, writing preferences, pet peeves, boundaries, and where external code folders live (if applicable). Remove unused HTML comment placeholders.
2. **`NOW.md`** — Replace starter bullets with the owner's items from Question 3 and Question 4. Include `Item | Owner | Status | Next step` plus a link to their first project file. Keep the file at or under 80 lines.
3. **`projects/<slug>/STATUS.md` and `projects/README.md`** — Create a lowercase folder under `projects/` for their first project (and any confirmed active projects from GitHub or recent work) using the template in `projects/README.md`. Record where each stopped, the next concrete step, and any separate external code folder or GitHub repo URL. Update the table in `projects/README.md`.
4. **`skills/` (help pick the best method for their existing skills):**
   - If the owner already has skills elsewhere, ask whether they prefer **(a) copying or moving them into `skills/<name>/SKILL.md`** so every AI app shares one source (preserving originals until verified), or **(b) leaving existing skill files where they live and listing them in the External Skills Index inside `skills/README.md`**.
   - Keep the two starter skills (`plain-english`, `session-handoff`) unless the owner wants to remove or edit them.
   - If Node.js is available and `skills/` changed, run `node scripts/workspace.mjs sync` so `.agents/skills/` and `.claude/skills/` match `skills/`.
5. **`routines/README.md` (track recurring tasks across every app):**
   - If the owner already runs scheduled tasks or automations (such as ChatGPT Scheduled, Claude scheduled tasks, Codex or Cursor automations, Hermes cron, OS Task Scheduler / cron, or GitHub Actions), log one row per routine (`Runs in`, `Routine`, `State`, `When`, `Last checked / result` with today's date). Mark anything you could not inspect directly as `Unverified`.
   - If they have no scheduled tasks yet, leave the starter tables untouched for later.
6. **`TOOLS.md`** — List every AI coding agent, hosted/mobile assistant (such as ChatGPT, Claude web, Gemini, Grok Bot, or Meta Muse), connected account, MCP/tool connector, and optional local tool (`git`, `node`). Mark each item as **Verified** (observed working), **Reported** (the owner uses it, access unverified), **Off-limits**, or **Not installed**. Keep personal use separate from AI access (using Gmail personally does not grant AI Gmail access).
7. **Tool parity files (only if `AGENTS.md` changed, `skills/` changed, or Copilot was requested):**
   - Ordinarily `AGENTS.md` stays untouched during setup because personal details live in `ME.md`, `NOW.md`, and `TOOLS.md`.
   - If the owner asked for custom global rules in `AGENTS.md` or added skills under `skills/`, run `node scripts/workspace.mjs sync` (add `--with-copilot` if they use GitHub Copilot). Without Node.js, mirror updated `AGENTS.md` text into `GEMINI.md` directly.

## Step 4: Propose tailored ideas from `expansions/` based on what you observed

Treat `expansions/` as a menu of optional ideas. Never dump all twelve on a beginner, and never skip an idea that solves a clear problem from the owner's past ~45 days of work, tools, or answers. Pitch a short numbered list of **only** the 1–4 ideas that fit them right now, and ask for a quick yes before enabling each one:

- **Shared `memory/` (`expansions/shared-memory.md`):** Suggest when they switch across two or more AI coding agents or assistants (such as Claude Code + Codex + Hermes Agent + Grok Build + ChatGPT/Grok Bot/Meta Muse) and keep repeating durable facts. Otherwise stick with native tool memory plus `ME.md` and `NOW.md`.
- **Separate Code Repos (`expansions/separate-code-repos.md`):** Suggest if they build websites or software repos to link from `projects/`.
- **Sync and Mobile (`expansions/sync-and-mobile.md`):** Suggest if they use phone or hosted AI assistants (ChatGPT, Claude mobile, Gemini, Grok Bot, Meta Muse) alongside a desktop AI and want a private GitHub repo so every tool reads pushed `NOW.md`.
- **Session Hooks (`expansions/session-hooks.md`):** Suggest if they use desktop coding agents (Claude Code, Codex, Antigravity, Hermes Agent, Grok Build, Cursor) daily and want `NOW.md` loaded automatically on session start.
- **Obsidian Mode (`expansions/obsidian.md`):** Suggest right away if they already use Obsidian.
- **Git Safety Guard (`expansions/git-safety.md`):** Suggest if this folder is a Git repository root and Node.js (20+ LTS) is installed (`node scripts/workspace.mjs install-hooks`; refuses to override existing global, local, or default hooks unless `--force` is passed).
- **Backups and Restore (`expansions/backups-and-restore.md`):** Suggest if they plan to store anything in gitignored `private/` or `local/` or switch between multiple machines.
- **Two-Model Review, Scheduled Routines, Helper Roles, Kanban Mirror, or Proof of Work:** Suggest only when recent sessions or answers show multi-model checking, weekly reviews or scattered app schedules (`expansions/routines.md`), repeated specialist work, an active board (Trello, Linear, GitHub Projects), or verification pain.

Apply only the ideas the owner approves, and leave the rest untouched in `expansions/` for later.

## Step 5: Tidy up starter setup files

Ask the owner before moving or replacing starter docs (or do it right away if they already asked you to tidy up starter instructions in the initial prompt):

1. If `SETUP.md` is still at the workspace root, move it to `archive/SETUP.md` so the root folder stays tidy while the setup guide stays available if they rerun setup later. If it already lives in `archive/SETUP.md` (rerun), leave it there.
2. Update `README.md` into a short personal home page for their workspace (or update any link pointing to `SETUP.md` so it points to `archive/SETUP.md`).
3. Remove only untouched starter placeholder text. Never delete user files or projects.

## Step 6: Verify everything after cleanup

Run verification after Step 5 so the final post-cleanup state is what gets checked:

- **If Node.js is installed:** Run `node scripts/workspace.mjs check` and fix every error it reports.
- **Without Node.js:** Read back `README.md`, `ME.md`, `NOW.md`, `TOOLS.md`, `projects/README.md`, `skills/README.md`, `routines/README.md`, and each new project `STATUS.md`. Confirm every internal link points to an existing file, `NOW.md` is at or under 80 lines, and no starter placeholders remain in edited files.

## Step 7: Finish with a plain-English summary

Reply concisely with:

- Where their workspace lives, what files you set up, how `skills/` and `routines/` were configured, and which existing repos or tools were linked.
- Which memory mode and expansion ideas were turned on (and which stay in `expansions/` for later).
- What checks passed (plus anything you could not inspect or skipped because Git, Node.js, or session history was absent).
- One concrete next step to start working on their first project right away, plus the quick handoff test: wrap up with `skills/session-handoff/SKILL.md`, then open a second AI tool in this folder (or attach `NOW.md` and `STATUS.md` in a web chat) and ask *"Where did I leave off, and what should I do next?"*
