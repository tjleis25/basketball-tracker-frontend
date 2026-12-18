---
name: commit-changes
description: Review and commit the intended code changes for the current task, then stop without pushing or creating a pull request.
---

# Commit changes

Use this workflow only when the user asks to commit the completed code changes.

## Before committing

- Inspect the current branch, worktree status, and complete diff, including staged and unstaged changes.
- Identify which changes belong to the requested task. Never include unrelated pre-existing user changes.
- If the intended files or scope are unclear, ask the user before staging anything.
- Review the diff for accidental changes, generated artifacts, credentials, secrets, or other sensitive data. Do not commit secrets; stop and report concerns rather than exposing or copying them.
- Check that the task's relevant validation has passed. If it has not, run the smallest appropriate existing check; if a check fails, report it and do not create a success-shaped commit.
- If there is nothing relevant to commit, report that and stop.

## Create the commit

- Stage only the specific files belonging to the requested task. Do not use blanket staging such as `git add .` or `git add -A`.
- Use a concise commit message that describes the change.
- Include this co-author trailer in the commit message:

  `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`

- Create the commit and verify its result with `git status` and the commit summary.

## Stop after committing

Report the commit hash, message, and any validation performed. Do not push, publish a branch, or create or update a pull request. Stop and leave those steps to the user.
