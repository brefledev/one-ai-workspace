# Backups and New-Computer Restore

Your workspace splits into two backup buckets:

1. **Tracked Markdown files (`AGENTS.md`, `ME.md`, `NOW.md`, `projects/`, `skills/`, `notes/`, `archive/`):** If you push to a **private** GitHub repo, GitHub already acts as an off-site backup with full history. Without GitHub, back up the whole folder using Time Machine, File History, an external drive, or an encrypted cloud folder.
2. **Gitignored folders (`private/` and `local/`):** Git ignores these by default, so pushing to GitHub will not back them up. Copy them to an external drive or an encrypted backup folder on a regular schedule.

## Five-minute new-computer checklist (`RESTORE.md`)

If you want a fast way to rebuild on a replacement laptop, save a short `notes/RESTORE.md` file with zero passwords inside:

```markdown
# Workspace Restore Checklist

1. Install Git, Node.js (20+ LTS), and the AI apps I use (listed in `TOOLS.md`).
2. Clone my private workspace repo into `~/Documents/my-workspace` (or restore from backup drive).
3. Restore `local/` and any `private/` files from my encrypted backup drive.
4. Run `node scripts/workspace.mjs check` to verify links, caps, and synced rules.
5. Re-enable the optional pre-commit safety hook with `node scripts/workspace.mjs install-hooks`.
6. Clone active external code repos listed in `projects/README.md` into `~/Code/` as needed.
```

## Test your backup once

Copy your backup into a temporary folder and check that you can open `NOW.md`, `ME.md`, and your active `projects/*/STATUS.md` files without missing links or locked archives.
