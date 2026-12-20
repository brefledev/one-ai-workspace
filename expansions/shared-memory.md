# Shared Memory (Native vs. Curated Folder)

Modern AI tools such as Claude Code, ChatGPT, and Cursor often include built-in memory. This workspace works with those built-in memories by default instead of fighting them.

## Two modes

### Option A: Native memory + core files (Day-1 default)

Let each AI app keep its own built-in memory for small tool habits, and put facts every tool needs into `ME.md`, `NOW.md`, and `projects/<name>/STATUS.md`.

Use Option A when you want zero extra folders to maintain.

### Option B: Small shared `memory/` folder

Add a `memory/` folder when you switch between multiple AI apps and want one tiny shared notebook of stable facts every tool can read at startup.

Keep `memory/` small: one fact or preference per file, indexed by a short `memory/MEMORY.md`.

```text
memory/
├── MEMORY.md
├── writing-voice.md
└── client-billing-rules.md
```

## Starter `memory/MEMORY.md`

```markdown
# Shared Memory

Read the short list below at the start of each session. Open individual note files only when relevant to the current task.

## Always Keep in Mind

- [writing-voice.md](writing-voice.md) — Keep emails under 150 words with one clear ask.

## On-Demand Notes

- [client-billing-rules.md](client-billing-rules.md) — Net-15 invoices sent on the first Monday of each month.
```

## How to turn Option B on

1. Create `memory/MEMORY.md` using the starter above.
2. Add two or three stable facts you find yourself repeating across different AI tools.
3. Keep behavioral rules in `AGENTS.md` and weekly status in `NOW.md`; use `memory/` for durable background facts only.
4. Keep personal tool auto-memory turned on or off per app — this folder works either way.
