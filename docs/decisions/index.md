# Decision records

- [Record decisions in an OKF knowledge base](0001-record-decisions-in-an-okf-bundle.md) - Keep architecture decisions, plans and guides as an OKF v0.3 bundle in docs/, so people and agents can search and navigate them.
- [Keep every site version in one repository](0002-version-branches-in-one-repository.md) - Each major version of the site is a long-lived branch (v4, v5) in this repository; work happens on short-lived <type>/<topic> branches merged by squash.
- [Share one tool module between MCP and WebMCP](0003-one-tool-module-for-mcp-and-webmcp.md) - The remote MCP server and WebMCP in the browser register the same read-only tools from src/lib/agent/tools.ts.
- [Keep content in JSON validated by Zod](0004-zod-json-content-layer.md) - Site content lives in src/content/*.json and is parsed by Zod schemas at build time, so a bad edit fails the build.
- [Configure Vercel without vercel.ts for now](0005-no-vercel-config-package.md) - Don't add @vercel/config or vercel.json until the project needs settings beyond next.config.ts.
- [Send the WebMCP origin trial token as a header](0006-origin-trial-token-as-header.md) - Chrome's WebMCP origin trial token goes in an Origin-Trial response header set in next.config.ts, read from WEBMCP_ORIGIN_TRIAL_TOKEN.
- [Gate every change on formatting, types, tests and accessibility](0007-quality-gates.md) - Version branches accept changes only through pull requests that pass Prettier, type-aware ESLint, typecheck, coverage floors, a build, Playwright with axe, and a workflow scan.
- [Cut releases from Conventional Commits with release-please](0008-releases-from-conventional-commits.md) - Pull request titles follow Conventional Commits, and release-please turns the squash commits on v4 into version bumps, a changelog and v4.x.y tags.
- [Build the UI with shadcn/ui on Base UI](0009-shadcn-ui-on-base-ui.md) - UI components come from shadcn/ui's base-nova style on Base UI, copied into src/components/ui and themed with shadcn's CSS variables; the repo ships shadcn's MCP server and agent skill for coding agents.
- [Treat WebMCP as an optional enhancement](0010-webmcp-is-optional.md) - WebMCP is an origin trial that can change or end, so the site only feature-detects it, never depends on it, and keeps /api/mcp and llms.txt as the stable ways in for agents.
