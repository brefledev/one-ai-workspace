# Skills

A skill is a short step-by-step recipe (`SKILL.md`) for a task you repeat often, such as editing drafts, prepping a weekly summary, or handing work off between AI tools.

## Two ways to organize skills

Pick whichever approach fits how you already work (setup helps you choose):

1. **Keep shared skills in this folder (`skills/<skill-name>/SKILL.md`):** Edit each recipe in one place. Every AI tool and web chat can read `skills/` directly. If Node.js (20+ LTS) is installed, `node scripts/workspace.mjs sync` also copies these skills into `.agents/skills/` and `.claude/skills/` so coding agents discover them automatically (without overwriting custom unmanaged skills).
2. **Keep existing skills where they already live and index them here:** If you already store skills inside another folder or app, leave them untouched and list them in the index table below so every AI knows they exist.

## Included Starter Skills

| Skill | File | What it does |
|---|---|---|
| `plain-english` | [plain-english/SKILL.md](plain-english/SKILL.md) | Cut AI filler and rewrite text in plain, direct English while keeping every fact intact. |
| `session-handoff` | [session-handoff/SKILL.md](session-handoff/SKILL.md) | Save current progress, decisions, and next steps to `STATUS.md` and `NOW.md` so the next AI picks right up. |

## External or Existing Skills Index (Optional)

If you keep skills outside this workspace, list them here during setup so every AI knows where to look:

| Skill | Where it lives | What it does |
|---|---|---|
| *(Add pointers to existing skills here if you prefer keeping them in place)* | — | — |

## Starter `SKILL.md` Template

Create `skills/<short-name>/SKILL.md` when a task repeats enough to deserve a consistent method:

```markdown
---
name: short-name
description: One-line summary of when an AI should use this skill.
---

# Skill Title

## When to Use

Name the exact trigger or recurring task.

## Steps

1. Read the needed input files.
2. Perform the work with clear rules and boundaries.
3. Check the result before reporting done.

## Done Looks Like

- Concrete output saved where expected.
- Short summary of what changed and what was verified.
```
