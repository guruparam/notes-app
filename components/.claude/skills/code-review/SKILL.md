---
name: code-review
description: Use when reviewing a pull request. Defines how findings are classified.
---

# Code review

1. Run `agentgov review prepare --base <base-ref>`; its `automatic_blockers` are `[BLOCKER]`s you must report, and `privileged_changes` need human approval.
2. Review against, in order: organization security rules, organization standards, reusable skills, project architecture, project domain rules, component instructions, tests.

Classify every finding as `[BLOCKER]` (security or correctness violation that must be fixed) or `[SUGGESTION]` (optional improvement). Never approve your own privileged governance changes.
