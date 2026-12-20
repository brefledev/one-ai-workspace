# Workspace Setup Guide (For Your AI Assistant)

Follow this guide when the owner asks you to set up this folder. Speak in plain English, move quickly, and end setup with their first real project ready to continue.

## Step 1: Inspect the folder before asking personal questions

Before collecting personal details, check your actual environment and files:

1. **Check write access:** Confirm you can read and edit files in this folder. If you are in a read-only chat without folder editing, tell the owner up front, complete the interview, and return ready-to-save Markdown blocks with clear instructions on where to save each file.
2. **Check Git location and repository visibility:** If shell access and `git` are available, run `git rev-parse --show-toplevel` to check whether this folder is a Git repo root or sits inside another parent Git repository. If it sits inside a parent repo, warn the owner before saving personal notes here. If a remote exists, note that `git remote -v` shows addresses only, with zero visibility info. Check repository visibility with authenticated `gh repo view --json visibility,isPrivate` when available; if you cannot verify visibility, tell the owner visibility is unknown and ask them to confirm the repo is Private before saving personal details. Never push automatically.
3. **Check for existing personal content:** Read `ME.md`, `NOW.md`, `TOOLS.md`, and `projects/`. If the owner already filled out parts of this workspace, preserve every existing answer and project file. Setup must stay safe to rerun.
4. **Check optional local tools:** Check whether `git` and `node` (20+ LTS) are available. Setup works fine without either one.

Give the owner a one-line heads-up before collecting personal answers:

> Note: Keep passwords and sensitive files outside this folder, because any AI with folder access can read files here.

## Step 2: Ask six plain-English questions in one pass

Ask all six questions together in one short, friendly message so the owner can answer in a minute:

1. **What is your name (optional), and what do you want help with in this folder?** (Work, side projects, writing, personal admin, coding, or a mix.)
2. **What is on your plate this week, and which one thing should we tackle first?**
3. **Where did you leave off on that first project?** (What is already done, what is stuck, or what decision is next?)
4. **How do you like AI answers written, and what drives you nuts?** (Length, tone, formatting, things to avoid.)
5. **Which AI apps and everyday tools do you use?** (For example: Claude Code, Codex, Cursor, Antigravity, Gemini CLI, ChatGPT, Obsidian, GitHub, email. Note which ones AI is allowed to use vs. off-limits.)
6. **Is there anything I should leave alone or always ask about before touching?** (Also mention where you keep software or website code if you build code projects — separate from this folder.)

Wait for the owner's answers before editing files. If an answer is brief, choose sensible defaults and skip dragging out another long interview.

## Step 3: Customize the workspace

Using the owner's answers, update these files without deleting existing personal content:

1. **`ME.md`** — Fill in their name (if given), what they do, writing preferences, pet peeves, boundaries, and where external code folders live (if applicable). Remove unused HTML comment placeholders.
2. **`NOW.md`** — Replace starter bullets with the owner's items from Question 2 and Question 3. Include `Item | Owner | Status | Next step` plus a link to their first project file. Keep the file at or under 80 lines.
3. **`projects/<slug>/STATUS.md` and `projects/README.md`** — Create a lowercase folder under `projects/` for their first project (for example `projects/website-refresh/STATUS.md`) using the template in `projects/README.md`. Record where they left off, the next step, and any separate external code repo path or URL. Add one row to the table in `projects/README.md`.
4. **`TOOLS.md`** — List their AI apps, connected accounts, and optional local tools (`git`, `node`). Mark each item as **Verified** (you observed it working), **Reported** (the owner uses it, access unverified), **Off-limits**, or **Not installed**. Keep personal tool use separate from AI access (using Gmail personally does not grant AI Gmail access).
5. **Tool parity files (only if `AGENTS.md` changed or Copilot was requested):**
   - Ordinarily `AGENTS.md` stays untouched during setup because personal details live in `ME.md`, `NOW.md`, and `TOOLS.md`.
   - If the owner asked for custom global rules in `AGENTS.md`, run `node scripts/workspace.mjs sync` (add `--with-copilot` if they use GitHub Copilot). Without Node.js, mirror the updated `AGENTS.md` into `GEMINI.md` directly.
6. **Memory default:** Keep native tool memory as the Day-1 default alongside `ME.md`, `NOW.md`, and `projects/`. Mention `expansions/shared-memory.md` and `expansions/helper-roles.md` as optional add-ons they can enable later whenever they want.

## Step 4: Offer optional Git safety hooks (only if this folder is a Git root and Node.js is available)

If this folder is a Git repository root and Node.js is installed, ask once whether they want to turn on the pre-commit safety hook (`node scripts/workspace.mjs install-hooks`), which checks staged commits for leaked API keys, large files (>2 MB), nested `.git` repos, `private/` commits, broken links, instruction drift, and `NOW.md` size limits. The installer refuses to override existing global, local, or default hooks unless `--force` is passed.

## Step 5: Tidy up starter setup files

Ask the owner before moving or replacing starter docs (or do it right away if they already asked you to tidy up starter instructions in the initial prompt):

1. If `SETUP.md` is still at the workspace root, move it to `archive/SETUP.md` so the root folder stays tidy while the setup guide stays available if they rerun setup later. If it already lives in `archive/SETUP.md` (rerun), leave it there.
2. Update `README.md` into a short personal home page for their workspace (or update any link pointing to `SETUP.md` so it points to `archive/SETUP.md`).
3. Remove only untouched starter placeholder text. Never delete user files or projects.

## Step 6: Verify everything after cleanup

Run verification after Step 5 so the final post-cleanup state is what gets checked:

- **If Node.js is installed:** Run `node scripts/workspace.mjs check` and fix every error it reports.
- **Without Node.js:** Read back `README.md`, `ME.md`, `NOW.md`, `TOOLS.md`, `projects/README.md`, and the new project's `STATUS.md`. Confirm every internal link points to an existing file, `NOW.md` is at or under 80 lines, and no starter placeholders remain in edited files.

## Step 7: Finish with a plain-English summary

Reply concisely with:

- What files you set up and where their first project lives.
- What checks passed (and anything skipped because Git or Node.js was absent).
- One concrete next step to start working on their first project right away.
- A reminder that they can test cross-tool continuity anytime by opening a second AI tool in this folder (or attaching `NOW.md` and the project `STATUS.md` in a web chat) and asking: *"Where did I leave off, and what should I do next?"*
