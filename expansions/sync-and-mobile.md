# Multi-Machine and Mobile AI Sync

If you use this folder on one computer only, plain files work fine with zero Git setup.

When you want a second laptop or a phone AI assistant (such as ChatGPT or Claude mobile connected to GitHub) to know what you finished five minutes ago, back this folder with a **private** GitHub repository.

## The four-step loop

1. **Before editing on desktop:** Pull the latest changes (`git pull --rebase`) so you start from current state.
2. **After progress:** Update `projects/<project>/STATUS.md` and `NOW.md`.
3. **Push:** Commit the updated files with a clear message and `git push`.
4. **Read on phone or web:** Tell your hosted assistant to fetch the latest pushed `NOW.md` from your private repo before answering status questions.

## How to verify your phone assistant read the live file

Hosted assistants sometimes answer from older chat memory instead of fetching your latest pushed file.

Give yourself a quick test:

1. Change one concrete line in `NOW.md` on your computer, commit it, and push it.
2. Open your phone assistant and ask: *"Read `NOW.md` from my workspace repo and tell me what needs my decision today."*
3. Check whether it quotes the exact line you pushed minutes ago. If it recites last week's tasks, tell it to re-fetch `NOW.md` directly from GitHub.

## Keep sensitive files separate

Git ignores `private/*` and `local/*` by default (though forced staging or previously tracked files would still push). Use an encrypted sync tool or password manager for sensitive files and heavy media.
