---
type: Decision
title: Configure Vercel without vercel.ts for now
description: Don't add @vercel/config or vercel.json until the project needs settings beyond next.config.ts.
tags: [vercel, dependencies, security]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-25"
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
sources:
  - id: vercel-ts
    resource: https://vercel.com/docs/project-configuration/vercel-ts
    title: "Vercel: vercel.ts"
---

# Configure Vercel without vercel.ts for now

## Context

Vercel recommends `vercel.ts` with the `@vercel/config` package for project configuration.[^vercel-ts] When v4 was scaffolded on December 24, 2026, that package pulled in a vulnerable version of `path-to-regexp`, and the site needed no settings beyond what `next.config.ts` already sets.

## Decision

Configure headers and build behaviour in `next.config.ts`. Don't add `vercel.json` or `@vercel/config`.

## Consequences

Revisit this when the site needs Vercel-only settings, such as schedules or rewrites to other services, and the package no longer carries a known vulnerability.

[^vercel-ts]: Vercel: vercel.ts
