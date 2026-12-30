---
type: Decision
title: Keep every site version in one repository
description: Each major version of the site is a long-lived branch (v4, v5) in this repository; work happens on short-lived <type>/<topic> branches merged by squash.
tags: [git, branching, release]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-25"
generated: { by: "agent:claude-code", at: "2026-12-29T22:45:00Z" }
sources:
  - id: readme
    resource: https://github.com/wlovo/portfolio/blob/v4/README.md
    title: "README: Versions live on branches"
---

# Keep every site version in one repository

## Context

Earlier versions of the site each lived in their own repository. The owner asked for one repository with a versioned branch scheme instead.

## Decision

- `v4` is the current version, Vercel's production branch and the GitHub default branch. `v5` will be the next redesign and deploys as a preview until launch.[^readme]
- Exception, decided by the owner on 2026-12-29: the redesign drafted in Penpot (named v5 there) lands straight on `v4`, because v4 hasn't launched yet. The `v5` branch starts with the first redesign after v4 launches.
- Work happens on short-lived branches named `<type>/<topic>` (for example `feat/blog-page`) and merges into the version branch by squash pull request. Git can't hold `v4/<topic>` branches while a `v4` branch exists.
- Releases within a version are tagged `v4.x.y`.
- To launch a version, switch Vercel's production branch and the GitHub default branch. Rolling back is the same change in reverse.

## Consequences

- Version branches are protected by the ruleset in `.github/rulesets/version-branches.json`.
- Older versions stay deployed at their branch preview URLs with `X-Robots-Tag: noindex`.

[^readme]: README: Versions live on branches
