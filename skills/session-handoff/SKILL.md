---
name: session-handoff
description: Save progress, decisions, and next steps to STATUS.md and NOW.md so another AI tool can pick right up.
---

# Session Handoff

Use this skill when wrapping up a work session or before switching to a different AI app or chat.

## Steps

1. **Update the owning project file (`projects/<project>/STATUS.md`):**
   - Set `Updated:` to today's date.
   - Record what finished, what decisions were made, and any blockers.
   - Write one concrete next step and verify links to any separate code folder or repo.
2. **Update `NOW.md`:**
   - Update the matching active line (`Item | Owner | Status | Next step | Link`).
   - Move completed work to `Recently Finished` and trim finished items older than 7 days so `NOW.md` stays at or under 80 lines.
3. **Check your work:**
   - If Node.js is installed, run `node scripts/workspace.mjs check` and fix any error.
   - Without Node.js, read back the updated `STATUS.md` and `NOW.md` to confirm links exist and nothing important was dropped.
4. **Commit only when appropriate:**
   - If this workspace uses Git (private repo) and the owner asked to save/sync, make a small scoped commit with a plain-English message. Ask before pushing to any shared or public repo.

## Done Looks Like

- `projects/<project>/STATUS.md` and `NOW.md` reflect the latest verified state.
- Short handoff summary returned: what changed, what was checked, and the exact next step for the next AI session.
