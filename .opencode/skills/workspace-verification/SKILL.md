---
name: workspace-verification
description: Use when adding or changing tests, fixing regressions, validating Nx targets, or preparing a build-ready change in this workspace.
---

# Workspace Verification

Use targeted verification first, then expand to the workspace when the change crosses project
boundaries.

## Commands

```bash
npm exec nx lint <project>
npm exec nx test <project>
npm exec nx build <project>
npm run affected
npm run lint
npm test
npm run build
```

## Rules

- Inspect the current worktree before changing files and preserve unrelated user changes.
- Add or update tests at the domain boundary for formulas, repositories, simulation state, and workflows.
- Test zero and unavailable values; KPI calculations must never divide by zero.
- Test Retail non-regression when touching shared compatibility code.
- Test Supermarket isolation when changing routes, libraries, aliases, or project metadata.
- Do not claim a check passed unless it was actually run.
- Separate pre-existing failures from failures introduced by the current change.
- Use `git diff --check` after manual edits.

## Required final report

State the files changed, commands run, pass/fail results, and any unverified external dependencies such
as Ollama, MCP, browser E2E, or production APIs.
