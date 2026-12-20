# Separate Code Repos

This workspace holds project plans, notes, decisions, links, and status. Software codebases, websites, and heavy build output belong in separate folders or Git repositories outside this folder.

Keeping them separate prevents giant dependency folders (`node_modules/`, `.venv/`, `dist/`) from slowing down searches, avoids broken nested Git repositories, and lets you share a public code repository while keeping your private planning notes in your personal workspace.

## Recommended layout

```text
~/Documents/my-workspace/          # This folder (plans, notes, status)
└── projects/
    └── bakery-site/
        └── STATUS.md              # Links out to ~/Code/bakery-site

~/Code/                            # Separate folder for actual codebases
├── bakery-site/                   # Own Git repo, own tests, own deploy settings
└── invoice-helper/                # Own Git repo
```

## Starting a new code project with your AI

Copy this prompt when you want your AI to start a new app or website in its own folder:

> Start a new project called `<project-name>`. Create a separate code folder outside this workspace at `~/Code/<project-name>` (and run `git init` there if Git is installed). Inside this workspace, create `projects/<project-name>/STATUS.md` pointing to that external folder, add one row to `projects/README.md`, and add an active line to `NOW.md`. Do not create any `.git` folder or build files inside this workspace.

## What belongs where

| Put it in this workspace (`projects/<name>/`) | Put it in the external code repo (`~/Code/<name>/`) |
|---|---|
| Goals, specs, meeting notes, and rough ideas | Source code, stylesheets, assets, and tests |
| Decision log and `STATUS.md` | Package lockfiles, `node_modules/`, and build output |
| Links to live URLs, issues, and staging previews | Code-specific `README.md`, CI config, and app config |

## Automatic check

If you use Node.js, `node scripts/workspace.mjs check` scans this workspace for nested `.git` folders or `.git` files and fails if any tool accidentally initializes or clones a repository inside your management folder.
