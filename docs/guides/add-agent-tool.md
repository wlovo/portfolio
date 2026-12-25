---
type: Guide
title: Add an agent tool
description: Add a read-only tool once so the MCP server and WebMCP both expose it.
tags: [mcp, webmcp]
status: stable
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
---

# Add an agent tool

1. Define the tool in `src/lib/agent/tools.ts` with `defineTool`: a snake_case `name`, a `title`, a `description` an agent can act on, a Zod `inputSchema` with `.describe()` on each field, and a pure `run` that reads the content layer.
2. Add it to `portfolioTools`. Both `/api/mcp` and WebMCP pick it up; see [the shared tools decision](../decisions/0003-one-tool-module-for-mcp-and-webmcp.md).
3. Add unit tests in `tests/tools.test.ts`, and add its name to the list in `e2e/webmcp.spec.ts`.
4. `/llms.txt` lists every tool by name automatically.
