---
type: Decision
title: Build the UI with shadcn/ui on Base UI
description: UI components come from shadcn/ui's base-nova style on Base UI, copied into src/components/ui and themed with shadcn's CSS variables; the repo ships shadcn's MCP server and agent skill for coding agents.
tags: [ui, design-system, components, agents]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-29"
generated: { by: "agent:claude-code", at: "2026-12-29T04:45:00Z" }
sources:
  - id: shadcn-mcp
    resource: https://ui.shadcn.com/docs/mcp
    title: shadcn MCP server
  - id: base-default
    resource: https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default
    title: Base UI becomes shadcn's default
  - id: skills
    resource: https://ui.shadcn.com/docs/changelog/2026-03-cli-v4
    title: shadcn CLI v4 and agent skills
---

# Build the UI with shadcn/ui on Base UI

## Context

The v5 redesign needs a component library. The owner compared shadcn/ui, daisyUI, FlyonUI, HeroUI, Untitled UI and Preline on fit with Next.js 16, React 19 and Tailwind CSS 4, accessibility, agent tooling and design kits, and chose shadcn/ui.

## Decision

- Components come from shadcn/ui's `base-nova` style on Base UI, Base UI being shadcn's default since July 2026.[^base-default] `components.json` records the style and paths, and the components live as source in `src/components/ui/`.
- Theme colors are shadcn's CSS variables (`background`, `foreground`, `card`, `primary`, `muted-foreground`, `border`, `ring` and the rest) in `src/app/globals.css`, plus this site's own `highlight`, `subtle` and `success`. Use these semantic classes, not raw palette colors. One `--radius` sets the radius scale.
- Runtime packages: `@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge` and `lucide-react`. Dev packages: `shadcn`, pinned so the CLI and its `shadcn/tailwind.css` match, and `tw-animate-css`.
- Coding agents get shadcn context from the repo: `.mcp.json` starts shadcn's MCP server from the pinned CLI,[^shadcn-mcp] and `.claude/skills/shadcn/` holds shadcn's agent skill, locked to an upstream commit in `skills-lock.json`.[^skills] Both stay as upstream ships them: Prettier, ESLint, TypeScript and Knip skip the skill folder.
- Custom pieces with no shadcn equivalent (the terminal, stats, section headings) are built on the same tokens.

## Consequences

- Component updates aren't automatic: run `npx shadcn add <component> --diff` to compare a local copy with upstream, and merge by hand.
- Interactive components are client components, so they add some JavaScript; keep pages prerendered.
- Knip doesn't report unused exports in `src/components/ui/`, because shadcn components export every part.
- Update the skill with `npx skills update`, then review its diff before committing.

[^shadcn-mcp]: shadcn MCP server

[^base-default]: Base UI becomes shadcn's default

[^skills]: shadcn CLI v4 and agent skills
