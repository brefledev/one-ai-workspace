# Proof of Work and Quick Checks

AI tools sound just as confident when they guess as when they verify. Three short habits keep errors rare.

## 1. Ask for evidence before accepting "done"

Whenever an AI says it updated a file, ran a command, or fixed a bug, expect one line of proof:

- **File edit:** the exact file path and a short readback of the changed section.
- **Command or test:** the command run and the observed pass/fail result.
- **Unchecked items:** an explicit note stating what could not be verified.

## 2. Test a new rule with a deliberate failure

If you add a new rule, script, or hook that claims to catch a mistake, feed it one fake mistake on purpose before trusting it. If a secret scanner fails to flag a fake test key, or a size check lets a 120-line `NOW.md` pass, you catch the gap immediately instead of weeks later.

## 3. Keep a 3-point check before anything public

Before publishing a post, pushing to a public repo, or sending a client deliverable, ask your AI to run this 3-point check:

1. **Facts and links:** Are all numbers, dates, names, and links verified against source files?
2. **Privacy:** Did any personal paths, private notes, API keys, or internal drafts leak into the output?
3. **Plain English:** Would a smart friend outside this project understand every sentence on the first read?
