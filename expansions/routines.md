# Scheduled Routines (Prep and Propose)

Two short routines keep a workspace tidy without constant manual maintenance: a daily morning check-in and a weekly inbox cleanup.

Follow one safety rule for every routine: **prep and propose, never ship.** A routine can read files, summarize status, and propose small cleanups. It asks for your yes before sending messages, publishing work, or deleting files.

## Routine 1: 5-minute morning check-in

Run this yourself or put it in any AI app's scheduled task feature:

> Read `NOW.md`, `inbox/`, and active `projects/*/STATUS.md` files. Give me a plain-English brief under 15 lines covering:
> 1. What needs my decision today.
> 2. My top three next actions.
> 3. Any finished items in `NOW.md` older than 7 days that I can trim (keep `NOW.md` at or under 80 lines).
> 4. Up to three small prep tasks you can draft for me if I say yes.
> Do not send anything, publish anything, or edit external accounts.

## Routine 2: Weekly inbox cleanup (Sunday evening or Friday afternoon)

> Read every file inside `inbox/`. For each item, suggest moving it into `projects/<name>/`, `notes/`, or `archive/`, or merging it into an existing note. Show me the full move list in a short table and wait for my yes before moving or deleting any file.

## Where to save custom routines

When you add more recurring procedures, create a `routines/` folder with one short `.md` file per routine (name, trigger, read-only vs. editable files, and exact prompt).
