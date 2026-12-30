---
type: Plan
title: Bring the Penpot redesign to v4
description: Move the site to the redesign drafted in Penpot (shadcn/ui components, new color tokens, new page layouts), on v4 before it launches.
tags: [redesign, ui, shadcn]
status: draft
generated: { by: "agent:claude-code", at: "2026-12-30T03:10:00Z" }
sources:
  - id: shadcn
    resource: https://ui.shadcn.com/docs/components
    title: shadcn/ui components
---

# Bring the Penpot redesign to v4

## Purpose

Visitors see the redesigned site: shadcn/ui components, the new teal and amber palette in light and dark, a clearer home page, project case studies and a résumé page for recruiters and hiring managers, while every page stays prerendered and usable by agents.

## Context

- The design lives in the owner's Penpot file "Portfolio": pages Design system, Components (shadcn's component set plus AI Elements), Desktop and Mobile. Its token sets use the same names as `src/app/globals.css`.
- Components come from shadcn/ui on Base UI; see [the shadcn decision](../decisions/0009-shadcn-ui-on-base-ui.md). The work lands on `v4`; see [the version branches decision](../decisions/0002-version-branches-in-one-repository.md).
- Owner decisions (2026-12-29): the home headline covers both identity work and agent tooling; "Get in touch" links to LinkedIn; the theme follows the visitor's system setting and falls back to dark; add a résumé page.
- Constraints from `AGENTS.md`: content stays in `src/content/*.json`, every page stays prerendered, `/api/mcp` stays the only function.

## Plan of work

1. Set up shadcn/ui and its agent tooling (#20).
2. Apply the redesign's color tokens, Card and Badge on the current pages, and the system-then-dark theme default.
3. Header and footer: Navigation Menu on desktop, Sheet menu on mobile, résumé link, LinkedIn contact. The header's Search button (Command palette with Ctrl K) follows separately, because shadcn's Command needs a new runtime package.
4. Home page layout, with the terminal as a Code Block and agent activity as Trace.
5. Projects page with a Toggle Group filter, and project case study pages.
6. Résumé page from the content layer, printable.
7. Light-theme pass and accessibility review, then the launch plan in [Launch v4](launch-v4.md).

The Penpot design was finished on 2026-12-29.

## Validation

- CI on each pull request: format, lint, Knip, typecheck, coverage, build, and Playwright with axe in light and dark mode.
- Each page compared with its Penpot board at 1440 and 375 px wide.

## Progress

- [x] 2026-12-29 shadcn/ui setup merged (#20)
- [x] 2026-12-30 Color tokens, Card, Badge, theme default (#22)
- [x] 2026-12-30 Header and footer (#23)
- [x] 2026-12-30 Home (#24)
- [x] 2026-12-30 Projects page (#25); case studies to follow
- [ ] Résumé page (this PR)
- [ ] Light-theme and accessibility pass

## Surprises and discoveries

- The build environment for agent pull requests can't reach ui.shadcn.com, so components there are ported from shadcn's registry source on GitHub; `npx shadcn add <name> --diff` shows any difference.

## Decision log

- 2026-12-30: the About page follows the Penpot board: photo, greeting and a shorter bio, LinkedIn and GitHub buttons, then Quick facts, Education and Research. Relevant coursework is no longer shown on the page; agents still get it from `get_education_and_skills`.
- 2026-12-30: case studies live at `/projects/<slug>` and are built only for projects with a `caseStudy` in `projects.json`; the others keep linking out. The design's screenshot carousel is left out until real screenshots of v4 exist, and "Ask about this project" waits on the decision about a paid AI model. The Quality section lists the checks CI runs instead of a test count, which would go stale. A content test checks that every file and code line a case study shows from this repository is real.
- 2026-12-30: the header search is shadcn's Command in a Dialog (adds `cmdk`, owner approved). It searches pages, projects, jobs and earlier projects passed in from the content layer at build time, so it needs no API route.
- 2026-12-30: the résumé page lives at `/resume` and the nav links there instead of downloading the PDF. Download PDF shows only once `resume.placeholder` is off; Print uses print styles that leave out the nav, footer and Agent mode panel. Its copy and skill groups are in `src/content/resume.json`, and jobs can list `resumeTags`.
- 2026-12-30: the projects page filter runs in the browser over a prerendered grid, so it needs no route per filter; without JavaScript every project shows. "What's Next?" (a link to GitHub with no tags) becomes a "More on GitHub" link under the grid.
- 2026-12-30: the home page's copy lives in `src/content/home.json`; short home versions of experience and projects are optional `period`, `highlights`, `featuredTags`, `summary` and `cover` fields beside the full text, which the résumé and projects pages keep using. `{years}` in that copy is computed from `site.startDate`. The home page drops the full skills list, as in the design; the résumé page will show it. Until a browser agent calls a tool, the agents card shows an example run, labeled as one.
- 2026-12-30: the home page is labeled "Work" in the header, as in the design. The Résumé link downloads the PDF until the résumé page exists.
- 2026-12-29: the redesign lands on `v4`, not a new `v5` branch, because v4 hasn't launched (owner).

## Outcome
