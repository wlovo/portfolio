---
type: Decision
title: Gate every change on formatting, types, tests and accessibility
description: Version branches accept changes only through pull requests that pass Prettier, type-aware ESLint, typecheck, coverage floors, a build, Playwright with axe, and a workflow scan.
tags: [ci, testing, accessibility, quality]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-25"
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
sources:
  - id: ci
    resource: https://github.com/wlovo/portfolio/blob/v4/.github/workflows/ci.yml
    title: CI workflow
  - id: ruleset
    resource: https://github.com/wlovo/portfolio/blob/v4/.github/rulesets/version-branches.json
    title: Version branch ruleset
  - id: a11y
    resource: https://playwright.dev/docs/accessibility-testing
    title: "Playwright: accessibility testing"
---

# Gate every change on formatting, types, tests and accessibility

## Context

The repository is public and is part of the owner's portfolio, so it should show good practice, and agents make many of its changes.

## Decision

- CI runs Prettier, ESLint with typescript-eslint `strictTypeChecked`, `tsc`, Vitest with coverage floors, a production build, and Playwright tests that scan each page for WCAG 2.1 AA issues with axe in light and dark mode.[^ci][^a11y] A second job scans the workflows with zizmor, and another validates this knowledge base.
- A ruleset on `v*` branches requires those checks and squash merges, and blocks force pushes and deletion.[^ruleset]
- Git hooks give the same feedback locally; they can be skipped, so CI stays the gate.

## Consequences

- Raise the coverage floors in `vitest.config.mts` as tests grow; don't lower them to land a change.
- Automated accessibility checks catch only part of the problems, so new UI still gets a manual check.

[^ci]: CI workflow

[^ruleset]: Version branch ruleset

[^a11y]: Playwright: accessibility testing
