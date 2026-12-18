---
name: frontend-ticket-workflow
description: Review a frontend task, criteria, or story; clarify requirements and safety concerns; get plan approval before implementation; then verify the work and stop for user review.
---

# Frontend ticket workflow

Use this workflow when the user provides a frontend task, acceptance criteria, or story ticket and expects it to be reviewed and implemented.

## 1. Review the request before changing code

- Read the ticket and identify its goal, acceptance criteria, expected user experience, constraints, and anything explicitly out of scope.
- Inspect the relevant parts of the existing codebase, including nearby components, styles, tests, and established patterns. Do not assume the ticket's proposed implementation is the only valid one.
- Assess ambiguity, dependencies, likely regressions, and relevant frontend quality and safety concerns: accessibility, responsive behavior, input validation, privacy, security, and data loss where applicable.
- Clearly separate facts from assumptions. Do not invent requirements or silently resolve decisions that materially affect behavior.
- Do not edit code during this review phase.

## 2. Ask clarifying questions

After the review, ask concise questions that resolve material uncertainties and safety concerns. Use the `ask_user` tool for questions that need an answer; group related questions into a focused form when practical.

- Ask only useful questions, not questions whose answers are already clear from the ticket or repository.
- Explain the relevant options or consequence when a decision affects scope, UX, data, or safety.
- If an ambiguity is non-blocking, identify a conservative proposed assumption and ask the user to confirm or correct it.
- If no clarification is needed, say so and proceed to propose the plan; do not fabricate questions.
- Wait for answers to blocking questions before proposing a final plan.

## 3. Propose a plan and wait for approval

Present a concise, ordered plan with the intended behavior, likely files or areas to change, and validation steps. Note any remaining assumptions and relevant risks.

Do not begin implementation until the user explicitly approves the plan. If the user changes the scope or plan, update it and obtain approval for the revised plan before editing.

## 4. Implement the approved plan

- Make focused changes that satisfy the confirmed acceptance criteria and follow existing project patterns.
- Preserve unrelated work and do not modify unrelated files.
- Add or update tests only for behavior introduced or fixed by the task.
- Surface errors explicitly and preserve accessibility and existing UX unless the approved requirements call for a change.
- If implementation reveals a material new ambiguity or risk, pause and ask before making that decision.

## 5. Verify and stop for user review

- Run the smallest relevant existing tests, checks, or build that covers the changes.
- Report the implementation, files changed, verification results, and any remaining limitations or assumptions.
- Stop and let the user review the work. Do not commit, push, or create a pull request unless the user separately asks for that action.
