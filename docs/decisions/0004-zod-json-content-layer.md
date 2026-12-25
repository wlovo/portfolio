---
type: Decision
title: Keep content in JSON validated by Zod
description: Site content lives in src/content/*.json and is parsed by Zod schemas at build time, so a bad edit fails the build.
tags: [content, zod]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-25"
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
sources:
  - id: schema
    resource: https://github.com/wlovo/portfolio/blob/v4/src/lib/content/schema.ts
    title: Content schemas
---

# Keep content in JSON validated by Zod

## Context

Content changes more often than code, and the same content feeds pages, MCP tools and `llms.txt`.

## Decision

- Content lives only in `src/content/*.json`. The shapes are Zod schemas in `src/lib/content/schema.ts`.[^schema]
- Only `src/lib/content/index.ts` imports the JSON, and it parses each file when the module loads. Lint enforces this boundary.

## Consequences

- A malformed edit fails the build with a clear Zod error instead of rendering wrong data.
- Types for content come from the schemas through `z.infer`.

[^schema]: Content schemas
