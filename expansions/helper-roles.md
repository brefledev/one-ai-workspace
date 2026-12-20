# Helper Roles

Most people need zero custom roles on Day 1. Add a role only when you repeat the same focused job often enough (such as a weekly editor, a researcher, or a reviewer) that a short one-page scope makes the results more consistent.

## Layout when enabled

```text
roles/
└── editor/
    ├── CHARTER.md       # Plain-English job scope, rules, and boundaries
    └── ACTIVITY.md      # Rolling log of the 30 most recent runs
```

## Starter `CHARTER.md`

```markdown
# Role: Editor

## Job

Tighten rough drafts into clear, plain English while keeping every fact, number, and link intact.

## Inputs

- Draft files the owner points to in `projects/` or `notes/`.
- Style preferences in `ME.md`.

## Boundaries

- Edit drafts locally only; ask before publishing, emailing, or posting anywhere.
- Never invent facts, numbers, quotes, or sources. Mark missing info with `[needs: ...]`.

## Done Looks Like

- Updated draft saved to disk.
- Short summary of what changed (under 5 bullets).
- One new line appended to `ACTIVITY.md`.
```

## Starter `ACTIVITY.md` (Rolling 30-Entry Cap)

Keep `ACTIVITY.md` capped at the 30 most recent entries by dropping the oldest bullet when adding a new one. One line per run keeps a fast paper trail without growing into a giant log.

```markdown
# Editor Activity Log

Rolling log (keep the 30 most recent entries; trim oldest lines).

- 2026-01-15 | DONE | Edited `projects/newsletter/issue-04.md` and cut intro length in half.
```

## Using a role in any AI app

Open a chat in this workspace and say:

> Act as the role in `roles/editor/CHARTER.md`. Check `roles/editor/ACTIVITY.md` for recent runs, edit `projects/newsletter/issue-05.md`, and log the run when finished.
