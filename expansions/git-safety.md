# Git Safety Guard (Opt-In)

Written rules in `AGENTS.md` rely on an AI remembering and obeying them. A Git pre-commit hook runs deterministic code before a commit finishes and blocks exact problems automatically.

This template includes a zero-dependency Node.js (20+ LTS) checker at `scripts/workspace.mjs` and a cross-platform hook at `.githooks/pre-commit`. Once enabled, the hook fails closed if Node.js or `scripts/workspace.mjs` is missing so commits cannot slip past unchecked.

## What the guard catches

| Check | What it blocks or warns on |
|---|---|
| **Leaked secrets** | High-confidence API keys, GitHub/AWS/Slack/Stripe tokens, and private key PEM blocks (including UTF-16 text). |
| **Oversized files** | Any file larger than 2 MB (heavy media belongs in `local/`). |
| **Nested `.git` repos** | Any `.git` folder, `.git` file, or submodule/gitlink inside a subfolder of this workspace (codebases belong outside this folder). Also warns on `node_modules/`, `.venv/`, and `__pycache__/` without scanning deep inside them. |
| **`private/` commits** | Any file inside `private/` (case-insensitive) other than `private/README.md`, plus tracked links pointing into `private/`. |
| **`NOW.md` size cap** | Warns past 80 lines or 8,000 characters; blocks commits past 100 lines or 10,000 characters. |
| **Instruction drift** | Blocks commits when `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, or `.cursor/rules/workspace.mdc` fall out of sync or core files go missing. |
| **Broken links** | Flags relative Markdown links (inline and reference-style) pointing to missing files, including incoming links broken by deletions or renames. |

## Turn it on (requires Git at this folder's root + Node.js 20+ LTS)

From the root of this folder, run:

```bash
node scripts/workspace.mjs install-hooks
```

`install-hooks` sets Git's local `core.hooksPath` to `.githooks`. It refuses to run inside a parent Git repo and refuses to override an existing global, local, or `.git/hooks/pre-commit` hook unless you pass `--force`.

## Test that the hook catches a real mistake

Before trusting any safety check, test a deliberate failure:

1. Run `node scripts/workspace.mjs check` to confirm your folder currently passes.
2. Temporarily create a dummy file inside `private/test-leak.txt`, stage it with `git add -f private/test-leak.txt`, and run `node scripts/workspace.mjs check --staged`.
3. Confirm the command exits with an error listing `private/test-leak.txt`.
4. Unstage with `git rm --cached private/test-leak.txt` (works before or after your first commit) and delete the temporary file.

## Turn it back off

```bash
git config --unset core.hooksPath
```

Note: Local Git hooks run on your computer only and can be bypassed with `git commit --no-verify`. They are a practical seatbelt against accidental mistakes, alongside keeping true secrets outside this workspace.
