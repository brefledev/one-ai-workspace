# Tools — What Is Connected vs. Off-Limits

Updated: YYYY-MM-DD

List the tools you use and what your AI has permission to do, so AI apps stop guessing which accounts or command-line tools are available.

Status labels:
- **Verified:** Tested and working inside this workspace.
- **Reported:** You use this app, though AI access is unverified or manual.
- **Off-limits:** Installed or owned by you, and AI must leave it alone.
- **Not installed:** Do not try to run this tool.

## AI Apps and Assistants

| App | Access Level | Notes |
|---|---|---|
| <!-- Example: Claude Code --> | <!-- Verified / Reported --> | <!-- Reads AGENTS.md via CLAUDE.md and skills via .claude/skills/ --> |
| <!-- Example: Codex / Gemini CLI / Antigravity / Hermes Agent / Grok Build / Cursor --> | <!-- Verified / Reported --> | <!-- Reads AGENTS.md/GEMINI.md and skills via .agents/skills/ --> |
| <!-- Example: ChatGPT / Claude Web / Gemini / Grok Bot / Meta Muse --> | <!-- Reported / Manual --> | <!-- Reads attached files or pushed private GitHub NOW.md --> |

## Connected Accounts, Connectors, and MCPs

| Service | Status | Boundary |
|---|---|---|
| <!-- Example: GitHub --> | <!-- Reported / Verified / Off-limits --> | <!-- Example: Private repos only; ask before anything public --> |
| <!-- Example: Email / Calendar / Cloud Drive --> | <!-- Off-limits / Reported --> | <!-- Example: Using Gmail personally is separate from giving an AI Gmail access --> |

## Connector and MCP Safety (Plain English)

- **What a connector or MCP server is:** A bridge that lets an AI app read or change an outside service (such as GitHub, a task board, or a browser) directly.
- **Start narrow:** Prefer read-only connectors or local synced files over giving an AI broad write access to personal email, cloud drives, or banking accounts.
- **Never store secrets here:** Keep passwords, API keys, and tokens in a password manager or your app's own credential settings — never paste them into `TOOLS.md` or any Markdown file.
- **Verify before assuming:** Record whether a connector was observed working (`Verified`) or only mentioned (`Reported`).

## Local Machine Tools (Optional)

| Tool | Status | Notes |
|---|---|---|
| Git | <!-- Verified / Not installed --> | Optional. Needed for change history, hooks, and GitHub sync. |
| Node.js (20+ LTS) | <!-- Verified / Not installed --> | Optional. Runs `scripts/workspace.mjs` for automated safety checks. |
| Code folder | <!-- Example: ~/Code --> | Separate location outside this folder for software and website repos. |
