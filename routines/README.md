# Routines

One place to track every scheduled task and recurring check-in across all your AI apps, coding agents, and computer schedulers (such as ChatGPT Scheduled, Claude scheduled tasks, Codex or Cursor automations, Hermes cron, GitHub Actions, or OS Task Scheduler / cron).

## How to use this folder

- **Each app owns its live schedule; this folder owns visibility.** Editing a row here does not change a timer inside another app. Keep the table current whenever you add, move, pause, or verify a routine.
- **Separate `Enabled` from `Last checked / result`.** `Enabled` means the scheduler can start the job; record the date and actual outcome of the last check separately. Mark unchecked statuses `Unverified`.
- **Default safety rule: prep and propose, never ship.** Routines read files, summarize status, and draft cleanups. Ask for your yes before sending messages, publishing work, spending money, or deleting files.
- **Store detailed prompts beside the table.** Put longer recurring instructions or checklists in `routines/<routine-name>.md` and link them from the table below. See [expansions/routines.md](../expansions/routines.md) for starter morning check-in and weekly inbox cleanup prompts.

## Active Routines

| Runs in | Routine | State | When | Last checked / result |
|---|---|---|---|---|
| *(Add your scheduled tasks during setup or when you turn one on; see [Scheduled Routines](../expansions/routines.md) for starter prompts)* | - | - | - | - |

## Paused or Retired Routines

Move turned-off schedules here instead of deleting history so you remember what was retired and avoid recreating duplicates.

| Runs in | Routine | Previous schedule | Note |
|---|---|---|---|
| *(None yet)* | - | - | - |

## Starter Routine File Template

Create `routines/<routine-name>.md` when a routine needs a reusable checklist or exact prompt:

```markdown
# Routine Name

- **Runs in:** App or scheduler name (for example: ChatGPT Scheduled, Codex, cron)
- **Schedule:** When it fires (include time zone)
- **State:** Enabled | Paused | Manual
- **Files read:** `NOW.md`, `inbox/`, `projects/*/STATUS.md`
- **Files editable:** None (prep and propose only)

## Prompt or Checklist

Paste the exact prompt or numbered steps here.

## Safety Boundary

Do not send messages, publish work, change external settings, or delete files without explicit approval.
```
