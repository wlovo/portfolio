---
type: Decision
title: Send the WebMCP origin trial token as a header
description: Chrome's WebMCP origin trial token goes in an Origin-Trial response header set in next.config.ts, read from WEBMCP_ORIGIN_TRIAL_TOKEN.
tags: [webmcp, chrome, headers]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-25"
generated: { by: "agent:claude-code", at: "2026-12-30T16:30:00Z" }
sources:
  - id: origin-trial
    resource: https://github.com/wlovo/portfolio/blob/v4/src/lib/agent/origin-trial.ts
    title: Origin trial header helper
---

# Send the WebMCP origin trial token as a header

## Context

Chrome enables an origin trial from an `Origin-Trial` response header or a `<meta http-equiv="origin-trial">` tag. Next.js `metadata.other` renders `<meta name=...>`, which Chrome ignores.

## Decision

- `src/lib/agent/origin-trial.ts` turns `WEBMCP_ORIGIN_TRIAL_TOKEN` into one `Origin-Trial` header per token, applied to every path in `next.config.ts`.[^origin-trial]
- The token lives in Vercel environment variables, never in the repository. Several tokens can be separated by commas, one per origin.

## Consequences

WebMCP turns on for visitors only on origins registered for the trial. Elsewhere the site shows that WebMCP isn't available and works as usual. Production is `https://wlovo.vercel.app`, so that is the origin to register; a token for the Vercel project's own `.vercel.app` address doesn't work there.

[^origin-trial]: Origin trial header helper
