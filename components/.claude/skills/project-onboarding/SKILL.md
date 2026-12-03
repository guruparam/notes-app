---
name: project-onboarding
description: Use when onboarding a project or refreshing its knowledge docs from a repository scan.
---

# Project onboarding

1. Run `agentgov project scan <repo-path> --repo <owner/name> --write` in the governance repo. It writes facts with evidence and verifies its own claims.
2. Fill the `to be drafted` sections of the generated file from the live code. Every statement must cite a file path; delete anything you cannot cite.
3. Never invent versions, commands or rules, and never copy secrets, tokens or personal data into knowledge files.
4. Run `agentgov knowledge verify <file> --repo-root <repo-path>` and `agentgov doctor`, then open a governance pull request for human review.
