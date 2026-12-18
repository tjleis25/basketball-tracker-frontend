---
name: pr-title-description
description: Suggest a clear pull request title and description based on the task and verified code changes, without creating or editing a pull request.
---

# Pull request title and description

Use this workflow when the user asks for a suggested pull request title and description.

## Gather context

- Read the task, acceptance criteria, or issue context provided by the user.
- Inspect the relevant diff and, when useful, recent commits to understand what changed and why.
- Identify the target base branch and review the complete pull request diff against the appropriate comparison point. Do not limit the review to the most recent commit or uncommitted changes.
- Use only available, verified information. Do not claim behavior, tests, or outcomes that the changes do not demonstrate.
- If the target changes or task context is unclear enough to affect the summary, ask a concise clarifying question before drafting.

## Draft the title

- Write a concise, specific title that communicates the primary change to a reviewer.
- Prefer clear action-oriented wording such as “Add”, “Fix”, or “Update”.
- Keep it easy to scan, avoid unnecessary prefixes and ticket details unless the project expects them, and do not add a trailing period.

## Draft the description

- Summarize the motivation and meaningful changes in reviewer-friendly language.
- Use a short summary and, when useful, sections such as `Summary`, `Changes`, and `Testing`.
- Distinguish functional changes from refactoring, testing, configuration, and documentation changes when relevant. Describe breaking changes or new setup requirements explicitly.
- Mention relevant validation that was actually run and its result. If no tests or checks were run, say so rather than implying they passed.
- Include known limitations or follow-up work when relevant; omit generic filler and unsupported claims.

## Respond

Present the title and description in copy-ready form. Keep the title separate from the body.

This skill only drafts text. Do not create, update, submit, or publish a pull request, and do not push changes unless the user separately requests those actions.
