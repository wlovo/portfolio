# Portfolio

William Lovo's personal portfolio, built to be read and used by people and by AI agents.

## Agent-ready by design

- **WebMCP:** every page registers typed tools with the visitor's browser agent through `document.modelContext.registerTool` (Chrome origin trial from Chrome 149). Where WebMCP isn't available the site works as usual.
- **Remote MCP server:** `/api/mcp` serves the same read-only tools over Streamable HTTP, so Claude, Cursor or any MCP client can query the portfolio.
- **llms.txt:** a Markdown summary of the site for language models, plus JSON-LD `Person` data on every page.

Both agent surfaces share one tool module, [`src/lib/agent/tools.ts`](src/lib/agent/tools.ts), backed by the Zod-validated content in `src/content/`.

## Stack

Next.js 16 (App Router, Cache Components, Partial Prefetching, React Compiler), React 19, TypeScript, Tailwind CSS 4, Zod 4, `mcp-handler`, Vitest, Vercel Web Analytics and Speed Insights. Hosted on Vercel's Hobby plan: every page is prerendered, and functions run only for `/api/mcp`.

## Knowledge base

[`docs/`](docs/index.md) holds the architecture overview, decision records, plans and guides as an [Open Knowledge Format](https://github.com/open-knowledge-format/open-knowledge-format) bundle, so people and agents can search it by type and tag, follow its links, and see which documents the owner has reviewed. `npm run check:docs` validates it.

## Checks and repository rules

- CI runs on every pull request and every push to a version branch: a scan that fails if any image in `public/` still carries EXIF or GPS metadata, then a Prettier format check, type-aware ESLint (typescript-eslint `strictTypeChecked`, plus import boundaries), [Knip](https://knip.dev) for unused files, exports and dependencies, typecheck, unit tests with coverage floors and a production build. An `e2e` job runs Playwright against that build: every page in light and dark mode with an axe WCAG 2.1 AA scan, plus WebMCP tool registration with a stubbed agent. A second job checks the workflows themselves with [zizmor](https://docs.zizmor.sh).
- Actions are pinned to full commit SHAs, and Dependabot proposes npm and Actions updates weekly, a week after each release.
- [`.github/rulesets/version-branches.json`](.github/rulesets/version-branches.json) protects `v*` branches: changes arrive by squash pull request with every CI job passing, and the branches can't be force-pushed or deleted. Import it under Settings → Rules → Rulesets → New ruleset → Import a ruleset.

## Versions live on branches

Each major version of the site is a long-lived branch in this one repository, instead of a new repository per redesign.

| Branch           | Purpose                                                                                                                                                                                       |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `v4`             | The current version. Vercel's production branch and the GitHub default branch.                                                                                                                |
| `<type>/<topic>` | Short-lived work on the current version, such as `feat/blog-page` or `fix/webmcp-detection`, merged into `v4` by squash pull request. Git can't hold `v4/<topic>` branches while `v4` exists. |
| `v5`             | The next redesign after v4 launches. Deploys as a preview until launch.                                                                                                                       |

- Releases within a version are tagged `v4.1.0`, `v4.2.0` and so on. [release-please](https://github.com/googleapis/release-please) keeps a release pull request open on `v4`; merging it bumps the version, updates `CHANGELOG.md` and tags the release. Pull request titles follow [Conventional Commits](https://www.conventionalcommits.org) so it can tell features from fixes.
- To launch a new version, change Vercel's production branch from `v4` to `v5` and make `v5` the GitHub default branch. Rolling back is the same change in reverse.
- Older versions stay deployed at their branch preview URLs, which send `X-Robots-Tag: noindex` so only the live version is indexed.

## Develop

Git hooks from [Lefthook](https://lefthook.dev) format and lint staged files on commit and run typecheck and tests on push. `npm install` sets them up; `npx lefthook install` does it again.

Coding agents read [`AGENTS.md`](AGENTS.md), which lists the commands, where code and content go, and what needs the owner's approval. `CLAUDE.md` imports it for Claude Code.

```bash
npm install
npm run dev        # http://localhost:3000
npm run format     # Prettier, with Tailwind class sorting
npm run lint
npm run typecheck
npm test
npm run test:coverage
npm run build && npm run test:e2e   # Playwright; needs `npx playwright install chromium` once
```

Connect an MCP client to `http://localhost:3000/api/mcp`. To try WebMCP locally, enable `chrome://flags/#enable-webmcp-testing` in Chrome.

To turn WebMCP on for visitors, register the production origin, `https://wlovo.vercel.app` (`site.url` in `src/content/site.json`), for Chrome's WebMCP origin trial and set `WEBMCP_ORIGIN_TRIAL_TOKEN` in Vercel (Production), then redeploy. The site sends it as an `Origin-Trial` response header. A token works only on the exact origin it was registered for, so keep one per origin, separated by commas. The trial runs through Chrome 166 and ends on May 24, 2027.

## License

The source code is under the [MIT License](LICENSE). The personal content in `src/content/`, the images in `public/` and the résumé are copyright William H. Lovo, all rights reserved. Report security issues as described in [SECURITY.md](SECURITY.md).
