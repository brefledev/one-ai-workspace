# Tools — What Is Connected vs. Off-Limits

Updated: YYYY-MM-DD

List the tools you use and what your AI has permission to do, so AI apps stop guessing which accounts or command-line tools are available.

Status labels:
- **Verified:** Tested and working inside this workspace.
- **Reported:** You use this app, though AI access is unverified or manual.
- **Off-limits:** Installed or owned by you, and AI must leave it alone.
- **Not installed:** Do not try to run this tool.

## AI Apps I Point at This Folder

| App | Access Level | Notes |
|---|---|---|
| <!-- Example: Claude Code --> | <!-- Verified / Reported --> | <!-- Reads AGENTS.md via CLAUDE.md --> |
| <!-- Example: Codex / Cursor / Antigravity / Gemini CLI / Claude Desktop --> | <!-- Verified / Reported --> | <!-- Add the apps you use --> |

## Connected Accounts and Services

| Service | Status | Boundary |
|---|---|---|
| <!-- Example: GitHub --> | <!-- Reported / Verified / Off-limits --> | <!-- Example: Private repos only; ask before anything public --> |
| <!-- Example: Email / Calendar / Cloud Drive --> | <!-- Off-limits / Reported --> | <!-- Example: Using Gmail personally is separate from giving an AI Gmail access --> |

## Local Machine Tools (Optional)

| Tool | Status | Notes |
|---|---|---|
| Git | <!-- Verified / Not installed --> | Optional. Needed for change history, hooks, and GitHub sync. |
| Node.js (20+ LTS) | <!-- Verified / Not installed --> | Optional. Runs `scripts/workspace.mjs` for automated safety checks. |
| Code folder | <!-- Example: ~/Code --> | Separate location outside this folder for software and website repos. |
