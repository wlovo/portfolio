---
type: Architecture
title: System overview
description: How content, pages and the two agent surfaces fit together in portfolio v4.
tags: [architecture, nextjs, mcp, webmcp]
status: stable
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
sources:
  - id: tools
    resource: https://github.com/wlovo/portfolio/blob/v4/src/lib/agent/tools.ts
    title: Agent tool module
  - id: content
    resource: https://github.com/wlovo/portfolio/blob/v4/src/lib/content/index.ts
    title: Content loader
---

# System overview

The site is a Next.js App Router app on Vercel's Hobby plan. Every page is prerendered at build time; `/api/mcp` is the only function.

## Layers

1. **Content:** JSON files in `src/content/`, validated by Zod schemas in `src/lib/content/schema.ts` and loaded only through `src/lib/content/index.ts`.[^content] See [the content layer decision](../decisions/0004-zod-json-content-layer.md).
2. **Agent tools:** pure, read-only functions in `src/lib/agent/tools.ts` that read the content layer and return JSON.[^tools] See [the shared tools decision](../decisions/0003-one-tool-module-for-mcp-and-webmcp.md).
3. **Surfaces:**
   - Pages in `src/app/` render the content for people.
   - `/api/mcp` serves the tools to any MCP client over Streamable HTTP.
   - `src/components/webmcp-tools.tsx` registers the same tools, plus navigation and theme tools, with the visitor's browser agent through WebMCP. Chrome turns WebMCP on with an origin trial token sent as a response header; see [the origin trial decision](../decisions/0006-origin-trial-token-as-header.md).
   - `/llms.txt` summarizes the content for language models.

## Quality gates

CI runs formatting, type-aware lint, typecheck, unit tests with coverage floors, a production build and Playwright browser tests with an accessibility scan. See [the quality gates decision](../decisions/0007-quality-gates.md).

[^content]: Content loader

[^tools]: Agent tool module
