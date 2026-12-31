---
type: Plan
title: Launch v4 on wlovo.vercel.app
description: What's left before the v4 site replaces the 3.0 site at wlovo.vercel.app.
tags: [launch, vercel, v4]
status: draft
generated: { by: "agent:claude-code", at: "2026-12-31T01:00:00Z" }
---

# Launch v4 on wlovo.vercel.app

## Purpose

Visitors to wlovo.vercel.app see the v4 site, with WebMCP working in Chrome, and the 3.0 site is retired.

## Context

- v4 deploys to production from the `v4` branch on its own Vercel project, `portfolio`. Since 2026-12-30, `wlovo.vercel.app` is a domain of that project; the 3.0 project, `profile-site-3-0`, keeps its last production deployment.
- A `.vercel.app` name belongs to one project at a time, so it has to be removed from the 3.0 project before the v4 project can add it.
- `site.url` in `src/content/site.json` is the production origin. Canonical links, Open Graph, the sitemap and `robots.txt` are built from it, so they already name `wlovo.vercel.app` before the switch.
- The owner decides when to launch; see [the version branches decision](../decisions/0002-version-branches-in-one-repository.md).

## Plan of work

1. Replace the placeholder résumé in `public/resume.pdf` and drop `resume.placeholder` in `site.json`.
2. Register the production origin for Chrome's WebMCP origin trial and set `WEBMCP_ORIGIN_TRIAL_TOKEN` in Vercel; see [the origin trial decision](../decisions/0006-origin-trial-token-as-header.md).
3. Move `wlovo.vercel.app` to the v4 project, then merge the release pull request, which tags `v4.0.0`. Afterwards remove `release-as` from `release-please-config.json` so later releases follow the commits. The owner does the move in the Vercel dashboard:
   1. In `profile-site-3-0`, open Settings, then Domains, and remove `wlovo.vercel.app`. Until the next step, the address shows Vercel's 404 page.
   2. In `portfolio`, open Settings, then Domains, add `wlovo.vercel.app` and connect it to Production.
   3. Open `https://wlovo.vercel.app` in a private window and check that the v4 header and `/llms.txt` load without a Vercel sign-in.
4. Archive or redirect the 3.0 site. Until then, keep the `profile-site-3-0` project and its last production deployment, so the rollback below stays one step.

To roll back, remove `wlovo.vercel.app` from `portfolio` and add it back to `profile-site-3-0`, connected to Production. The 3.0 production deployment is untouched by the move, so it serves again as soon as the domain is back.

The WebMCP origin trial token is tied to one exact origin. A token registered for the project's own `.vercel.app` address doesn't work on `wlovo.vercel.app`, so register `https://wlovo.vercel.app` and list both tokens in `WEBMCP_ORIGIN_TRIAL_TOKEN`, separated by a comma. This can happen before or after the switch.

## Validation

- CI is green on `v4`, including the Playwright and accessibility checks.
- In Chrome with the trial token, the Agent mode panel says WebMCP tools are live.
- `https://wlovo.vercel.app/robots.txt` names the sitemap, and the page source of `/about` has a canonical link to `https://wlovo.vercel.app/about`.

## Progress

- [ ] Real résumé
- [ ] Origin trial token (registered for `https://wlovo.vercel.app` on 2026-12-30; the owner sets it in Vercel)
- [x] Alias moved (2026-12-30, by the owner in the Vercel dashboard)
- [ ] 3.0 retired

## Surprises and discoveries

None yet.

## Decision log

None yet.

## Outcome

Not finished.
