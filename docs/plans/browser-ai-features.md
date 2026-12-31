---
type: Plan
title: Agent and built-in AI features
description: Candidate features that use WebMCP and Chrome's built-in AI APIs, what each needs, how each falls back, and the upkeep the WebMCP origin trial needs.
tags: [webmcp, chrome, built-in-ai, agents, roadmap]
status: draft
generated: { by: "agent:claude-code", at: "2026-12-31T01:00:00Z" }
sources:
  - id: webmcp
    resource: https://developer.chrome.com/docs/ai/webmcp
    title: Chrome WebMCP documentation
  - id: built-in-apis
    resource: https://developer.chrome.com/docs/ai/built-in-apis
    title: Chrome built-in AI APIs
  - id: prompt-api
    resource: https://developer.chrome.com/docs/ai/prompt-api
    title: Prompt API
---

# Agent and built-in AI features

## Purpose

Visitors with a capable Chrome get more from the site, such as asking questions about William's work or searching by meaning, at no cost per request, while everyone else gets the same site they have today.

## Context

- WebMCP already registers the site's read-only tools in the browser. It's an origin trial and stays optional: see [the WebMCP decision](../decisions/0010-webmcp-is-optional.md).
- Chrome's built-in AI APIs run models on the visitor's device, so they need no paid AI provider. Only APIs that are stable or in an origin trial reach visitors; developer trials only work behind a flag in the owner's own browser.[^built-in-apis]
- The Prompt API is listed for web pages from Chrome 148, but the same page also says it's only stable for extensions, so check its status before building on it. It needs desktop Chrome on Windows, macOS, Linux or a Chromebook Plus, about 22 GB of free disk, more than 4 GB of video memory and 16 GB of RAM, and the first use downloads the model.[^prompt-api]
- Every page is prerendered and `/api/mcp` is the only function; these features run in the browser, so they keep the site inside the Hobby plan.

## Plan of work

Each candidate is one or more pull requests, and each needs the owner's pick before it starts.

1. **Ask panel on Chrome's built-in model.** A panel where a visitor asks about William's work and gets answers grounded in the site's content. Uses the Prompt API (`LanguageModel`) with the content from `src/lib/agent/tools.ts` as context, and structured output where it helps. Shows only where `LanguageModel.availability()` says it can run, starts the model download only on a click, and otherwise links to `llms.txt` and `/api/mcp`. Replaces the paid-model Ask panel left out of the redesign.
2. **Smarter Ctrl K search.** Rank results by meaning, so "login" finds the passkeys work. Candidate API: the Semantic Embedder API (`embeddinggemma-300m`), which is a developer trial behind a Chrome Canary flag today, so this waits until it reaches an origin trial or stable. The current keyword search stays the fallback.
3. **Agent tools.** Let the Ask panel call the site's own tools, so answers can list projects or open a page. Depends on tool use in the Prompt API, which is behind a flag today and which Gemma 4 support is expected to bring. Also review the tool list as content grows (for example a case study tool) and keep every content tool in `src/lib/agent/tools.ts`.
4. **More candidates.** A short summary of each case study with the Summarizer API (stable since Chrome 138), page translation with the Translator API (stable since Chrome 138), and a Playwright check that lists the registered WebMCP tools the way the Model Context Tool Inspector extension does.

## Upkeep for the WebMCP origin trial

- The owner keeps the token in `WEBMCP_ORIGIN_TRIAL_TOKEN` (Production) and redeploys after any change.
- The trial ends on 2027-05-24. Chrome emails the registered account about renewals; renew and replace the token, or remove the variable once WebMCP ships or the trial ends.
- Check Chrome's WebMCP documentation for API changes before each release that touches `src/lib/agent/webmcp.ts`.[^webmcp]

## Validation

- Each feature hides itself in a browser without the API, which a Playwright test checks.
- CI stays green, including the axe checks for any new panel.

## Progress

- [x] WebMCP feature detection and safe tool registration (2026-12-31)
- [ ] Ask panel on Chrome's built-in model
- [ ] Smarter Ctrl K search
- [ ] Agent tools in the Ask panel

## Surprises and discoveries

- Chrome's built-in AI page lists the Prompt API for web pages from Chrome 148 but also describes it as extension-only on stable (seen 2026-12-30).

## Decision log

- 2026-12-31: The owner asked for these candidates to be part of the plans.

## Outcome

Not started.

[^webmcp]: Chrome WebMCP documentation

[^built-in-apis]: Chrome built-in AI APIs

[^prompt-api]: Prompt API
