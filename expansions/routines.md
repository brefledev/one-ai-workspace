# Scheduled Routines (Cross-App Tracker + Starter Prompts)

Once you use more than one AI tool, recurring tasks scatter fast — a morning brief in one app, a weekly review in another, a cron job or GitHub Action somewhere else. Track all of them in [`routines/README.md`](../routines/README.md) so you always know what runs, where it runs, whether it is enabled, and when you last checked it.

Follow two core rules for every routine:

1. **Prep and propose, never ship.** A routine can read files, summarize status, and propose small cleanups. It asks for your yes before sending messages, publishing work, spending money, or deleting files.
2. **Each app owns its schedule; `routines/README.md` owns visibility.** Keep the app's native settings as the place you edit triggers, and update the matching row in `routines/README.md` whenever you add, move, pause, or verify a job. Keep `Enabled` separate from `Last checked / result`, and move turned-off jobs to **Paused or Retired Routines**.

## Routine 1: 5-minute morning check-in

Run this yourself or put it in any AI app's scheduled task feature, then log it in `routines/README.md`:

> Read `NOW.md`, `inbox/`, `routines/README.md`, and active `projects/*/STATUS.md` files. Give me a plain-English brief under 15 lines covering:
> 1. What needs my decision today.
> 2. My top three next actions.
> 3. Any finished items in `NOW.md` older than 7 days that I can trim (keep `NOW.md` at or under 80 lines).
> 4. Any enabled routine in `routines/README.md` that failed or looks overdue for a check.
> 5. Up to three small prep tasks you can draft for me if I say yes.
> Do not send anything, publish anything, or edit external accounts.

## Routine 2: Weekly inbox cleanup (Sunday evening or Friday afternoon)

> Read every file inside `inbox/`. For each item, suggest moving it into `projects/<name>/`, `notes/`, `skills/`, or `archive/`, or merging it into an existing note. Show me the full move list in a short table and wait for my yes before moving or deleting any file.

## Audit existing routines across all your apps

If you already have scheduled tasks scattered across tools (ChatGPT Scheduled, Claude scheduled tasks, Codex or Cursor automations, Hermes cron, OS Task Scheduler / cron / launchd, or GitHub Actions), paste this prompt into your AI:

> Check every local scheduler or AI automation config you can legitimately inspect read-only, and ask me about any hosted web or mobile schedules you cannot see. Update `routines/README.md` with one row per routine (`Runs in`, `Routine`, `State`, `When`, and `Last checked / result` with today's date). Mark anything you could not verify as `Unverified`, move turned-off jobs to `Paused or Retired Routines`, and flag duplicates or silent failures. Do not change any live app schedules without my yes.

## Where to save custom routine prompts

For any recurring procedure longer than a couple of lines, save a dedicated file at `routines/<routine-name>.md` using the starter template in [`routines/README.md`](../routines/README.md) and link to it from the Active Routines table.
