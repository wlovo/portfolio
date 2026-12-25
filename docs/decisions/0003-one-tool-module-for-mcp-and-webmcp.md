---
type: Decision
title: Share one tool module between MCP and WebMCP
description: The remote MCP server and WebMCP in the browser register the same read-only tools from src/lib/agent/tools.ts.
tags: [mcp, webmcp, architecture]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-25"
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
sources:
  - id: tools
    resource: https://github.com/wlovo/portfolio/blob/v4/src/lib/agent/tools.ts
    title: Agent tool module
  - id: webmcp
    resource: https://developer.chrome.com/docs/ai/webmcp
    title: Chrome WebMCP documentation
---

# Share one tool module between MCP and WebMCP

## Context

The site offers its content to agents in two ways: a remote MCP server at `/api/mcp`, and WebMCP tools in the visitor's browser.[^webmcp] Two separate implementations would drift apart.

## Decision

- Content tools are defined once in `src/lib/agent/tools.ts` as pure, read-only functions with Zod input schemas.[^tools]
- `/api/mcp` and `src/components/webmcp-tools.tsx` both loop over that list. Only tools that need the router or the DOM (navigation, theme) live in the WebMCP component.

## Consequences

- WebMCP runs in the browser, so the tools and the content they read ship in the client bundle. The content is small and already public, so this is accepted.
- A new content tool appears on both surfaces at once and is covered by one set of unit tests.

[^tools]: Agent tool module

[^webmcp]: Chrome WebMCP documentation
