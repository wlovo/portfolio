---
type: Decision
title: Treat WebMCP as an optional enhancement
description: WebMCP is an origin trial that can change or end, so the site only feature-detects it, never depends on it, and keeps /api/mcp and llms.txt as the stable ways in for agents.
tags: [webmcp, chrome, origin-trial, agents]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-31"
generated: { by: "agent:claude-code", at: "2026-12-31T01:00:00Z" }
sources:
  - id: webmcp
    resource: https://developer.chrome.com/docs/ai/webmcp
    title: Chrome WebMCP documentation
  - id: origin-trials
    resource: https://developer.chrome.com/docs/web-platform/origin-trials
    title: Get started with origin trials
---

# Treat WebMCP as an optional enhancement

## Context

WebMCP reaches visitors through Chrome's origin trial, which runs from Chrome 149 to 166 and ends on 2027-05-24.[^webmcp] When the owner registered `https://wlovo.vercel.app`, the trial's terms said that the feature is experimental, may change during the trial, may never ship, and may be unavailable for a while even if it does. Chrome turns an origin trial feature off if it is used on more than 1% of Chrome page loads (median over 14 days), and sites are expected to detect the feature and degrade gracefully.[^origin-trials]

## Decision

- `getModelContext()` in `src/lib/agent/webmcp.ts` detects `document.modelContext` and its `registerTool` function. Where either is missing, the site registers nothing and the Agent mode panel says that WebMCP isn't available.
- `registerTools()` never throws: a tool that fails to register, by a thrown error or a rejected promise, is logged and skipped, so a change in the API can't break a page.
- No page, link or piece of content depends on WebMCP. The remote MCP server at `/api/mcp` and `llms.txt` stay the stable ways in for agents and share the same tools ([one tool module](0003-one-tool-module-for-mcp-and-webmcp.md)).
- The token comes from the `WEBMCP_ORIGIN_TRIAL_TOKEN` environment variable ([token as a header](0006-origin-trial-token-as-header.md)). Removing it and redeploying turns WebMCP off for visitors without a code change.

## Consequences

- A personal portfolio is far below 1% of Chrome page loads, so the usage cap needs no limiting code. If the trial disables WebMCP anyway, the site behaves as it does in a browser without WebMCP.
- Before the trial ends, the owner renews the token if Chrome extends the trial, or removes the variable once WebMCP ships or the trial is over. See the [browser AI features plan](../plans/browser-ai-features.md).
- Changes to the WebMCP API are tracked in Chrome's documentation and handled in `src/lib/agent/webmcp.ts` alone.

[^webmcp]: Chrome WebMCP documentation

[^origin-trials]: Get started with origin trials
