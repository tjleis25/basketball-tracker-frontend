---
name: code-review
description: Review code changes for actionable defects, regressions, and security concerns; report findings without modifying code.
---

# Code review

Use this workflow when asked to review a change, patch, branch, or implementation.

## Review scope

- Establish the requested scope and the correct comparison point. Inspect the complete relevant diff and enough surrounding code to understand behavior, call sites, tests, and established patterns.
- Review only the requested changes and directly affected behavior. Do not edit files or fix findings as part of a review unless the user separately asks for implementation.
- If the target or comparison point is unclear and would materially affect the review, ask before proceeding.
- For a request explicitly asking to find exploitable vulnerabilities or perform a security review, use the security-review capability first, if available. If unavailable, perform the review within existing capabilities and disclose any limitations. For ordinary code reviews, consider security concerns relevant to the changed code without turning the review into an unrelated security audit.
- Run relevant existing tests, linting, type checks, or build commands when necessary to verify suspected defects. Report which checks were performed and their results. Do not modify files to make checks pass.

## What to look for

- Correctness defects, missing edge cases, and violations of the stated requirements.
- Regressions to existing behavior, state handling, error handling, compatibility, or user experience.
- Test gaps that leave a changed behavior unverified, and tests that fail to reflect the intended behavior.
- Security and privacy risks relevant to the change, such as broken authorization boundaries, unsafe input handling, sensitive data exposure, or insecure handling of external data.
- Accessibility or responsive behavior regressions when the change affects the interface.

- Verify the implementation against the original ticket and
  its confirmed acceptance criteria. Identify any missing,
  incomplete, or incorrectly implemented requirements.

Trace important behavior through relevant code rather than judging isolated lines. Verify each suspected issue against the implementation and avoid treating style preferences, speculative risks, or unsupported assumptions as defects.

## Report findings

- Lead with actionable findings, ordered by severity: critical, high, medium, then low.
- For every finding, identify the exact file and line, explain the triggering conditions and concrete impact, and briefly state why it is a defect or risk.
- Keep each finding focused on one issue. Do not report the same underlying problem multiple times.
- Include a fix direction only when it clarifies the issue; do not prescribe unrelated redesigns.
- Do not include line references that are outside the changed code unless needed to pinpoint directly affected behavior.
- If there are no actionable findings, say so plainly. Mention relevant coverage or limitations, and do not imply that the absence of findings proves the change is risk-free.

## Review conclusion

Conclude with one of the following recommendations:

- APPROVE: No actionable findings requiring changes.
- REQUEST CHANGES: Findings should be resolved before approval.
- NEEDS CLARIFICATION: Additional information is required
  before completing the review.

Do not submit an approval, create a commit, push changes,
or modify a pull request unless separately requested.
