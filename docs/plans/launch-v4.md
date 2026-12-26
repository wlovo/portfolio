---
type: Plan
title: Launch v4 on wlovo.vercel.app
description: What's left before the v4 site replaces the 3.0 site at wlovo.vercel.app.
tags: [launch, vercel, v4]
status: draft
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
---

# Launch v4 on wlovo.vercel.app

## Purpose

Visitors to wlovo.vercel.app see the v4 site, with WebMCP working in Chrome, and the 3.0 site is retired.

## Context

- v4 already deploys to production from the `v4` branch on its own Vercel project. `wlovo.vercel.app` still points to the 3.0 project.
- The owner decides when to launch; see [the version branches decision](../decisions/0002-version-branches-in-one-repository.md).

## Plan of work

1. Replace the placeholder résumé in `public/resume.pdf` and drop `resume.placeholder` in `site.json`.
2. Register the production origin for Chrome's WebMCP origin trial and set `WEBMCP_ORIGIN_TRIAL_TOKEN` in Vercel; see [the origin trial decision](../decisions/0006-origin-trial-token-as-header.md).
3. Move the `wlovo.vercel.app` alias to the v4 project, then merge the release pull request, which tags `v4.0.0`. Afterwards remove `release-as` from `release-please-config.json` so later releases follow the commits.
4. Archive or redirect the 3.0 site.

## Validation

- CI is green on `v4`, including the Playwright and accessibility checks.
- In Chrome with the trial token, the Agent mode panel says WebMCP tools are live.

## Progress

- [ ] Real résumé
- [ ] Origin trial token
- [ ] Alias moved
- [ ] 3.0 retired

## Surprises and discoveries

None yet.

## Decision log

None yet.

## Outcome

Not finished.
