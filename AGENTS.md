<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio

William Lovo's personal portfolio: Next.js App Router on Vercel's Hobby plan, built to be used by people and by AI agents (WebMCP, a remote MCP server at `/api/mcp`, and `llms.txt`). This repository is public.

## Commands

- `npm ci` to install. Don't add, remove or upgrade dependencies unless the task asks for it.
- Git hooks (Lefthook, `lefthook.yml`) format and lint staged files on commit, and run typecheck and tests on push. Claude Code also formats each file it edits through `.claude/settings.json`. Don't skip hooks with `--no-verify`.
- `npm run dev` for the dev server at http://localhost:3000. The MCP endpoint is http://localhost:3000/api/mcp.
- While iterating: `npm run lint`, `npm run typecheck`, `npm test`. `npm run format` applies Prettier; CI fails on unformatted files.
- Before finishing: `npm run format`, then the three checks above. CI runs `npm run test:coverage`, which fails below the coverage floors in `vitest.config.mts`; add tests with new logic in `src/lib` or a route.
- Browser tests: `npm run build && npm run test:e2e` runs Playwright in `e2e/` against a production build: each page, an axe WCAG 2.1 AA scan in light and dark mode, and WebMCP tool registration with a stubbed agent. Install the browser once with `npx playwright install chromium`. Also run `npm run build` when you change `next.config.ts`, add or move a route, or touch caching, because a page that stops prerendering fails the build.

## Where things go

- **Content** lives only in `src/content/*.json`. Edit text there, never in components. Shapes are Zod schemas in `src/lib/content/schema.ts`; change the schema with the JSON. Only `src/lib/content/index.ts` imports the JSON files, and lint enforces it. `src/lib` never imports `src/components` or `src/app`.
- `npm run knip` fails on unused files, exports and dependencies; delete what it finds rather than ignoring it.
- **Agent tools** live only in `src/lib/agent/tools.ts`. Both the remote MCP server (`src/app/api/mcp/route.ts`) and WebMCP in the browser (`src/components/webmcp-tools.tsx`) register that one list, so add or change a tool there, never in one surface alone. Tools are read-only and pure: they read the content layer and return JSON. Cover each tool in `tests/tools.test.ts`.
- **Browser-only WebMCP tools** (navigation, theme) stay in `src/components/webmcp-tools.tsx`, because they need the router or the DOM.
- **`src/app/llms.txt/route.ts`** summarizes the content for language models. Update it when you add a content type.
- **UI components** come from shadcn/ui on Base UI and live in `src/components/ui/` (see `docs/decisions/0009-shadcn-ui-on-base-ui.md`). Before writing or changing one, read https://ui.shadcn.com/llms.txt and run `npx shadcn docs <component>`. Add components with `npx shadcn add`, preview with `--dry-run`, and compare with upstream with `--diff` before merging. Use the semantic color classes from `src/app/globals.css` (`bg-card`, `text-muted-foreground`, `text-primary`), not raw palette colors. The shadcn skill in `.claude/skills/shadcn/` and the MCP server in `.mcp.json` give more context; `docs/guides/shadcn-agent-tooling.md` covers other editors.
- **Origin trial:** `src/lib/agent/origin-trial.ts` turns `WEBMCP_ORIGIN_TRIAL_TOKEN` into `Origin-Trial` response headers in `next.config.ts`. The token lives in Vercel environment variables, never in the repository. WebMCP is optional: feature-detect it and never make a page depend on it (`docs/decisions/0010-webmcp-is-optional.md`).

## Knowledge base

`docs/` is an Open Knowledge Format (OKF) v0.3 bundle. Start at `docs/index.md`.

- **Decisions** in `docs/decisions/` with `x-adr-status: accepted` bind changes to this repo. If a task conflicts with one, stop and propose a change to that decision instead of working around it. `proposed` decisions are context; `superseded` ones are history.
- When a change makes or reverses a lasting choice (a dependency, a boundary, a workflow), add or update a decision record in the same pull request.
- For work that spans several pull requests, write an execution plan in `docs/plans/` as `docs/plans/exec-plans.md` describes, and keep its Progress and Decision log current.
- Every document needs frontmatter with `type`, `title`, `description` and `status`. Set `generated: { by: "agent:<your tool>", at: "<now>" }` when you write or substantially change one, and leave `verified` to the owner. List it in its directory's `index.md` and add a dated line to `docs/log.md`.
- `npm run check:docs` validates the bundle; CI and the pre-commit hook run it.

## Constraints

- Every page is prerendered and `/api/mcp` is the only function. Keep it that way to stay inside the Hobby plan; ask before adding a dynamic route, a database or a paid service.
- No `vercel.json` or `@vercel/config` for now: `@vercel/config` pulled in a vulnerable `path-to-regexp`, and nothing needs it yet.
- Résumé: `public/resume.pdf` is a placeholder while `site.json` has `resume.placeholder: true`. Don't present it as a real résumé.

## Public repository: no secrets or private data

- Never commit keys, tokens, `.env` files, or Vercel and GitHub account IDs. Secrets go in Vercel environment variables.
- Strip metadata from every image before adding it to `public/`, because phone photos carry GPS coordinates. For example: `magick input.jpg -strip -resize 640x640 public/name.webp`.
- Keep personal details to what the site already shows: no home address, phone number, personal email or family names.

## Branches and pull requests

- `v4` is the default branch and Vercel's production branch. Never push to it directly.
- Work on a short-lived branch named `<type>/<topic>`, such as `feat/blog-page` or `fix/webmcp-detection`, where type is `feat`, `fix`, `docs`, `chore`, `ci`, `test` or `refactor`. Git can't hold `v4/<topic>` branches while a `v4` branch exists.
- Merge into `v4` by squash pull request once CI passes. Pull request titles follow Conventional Commits (`feat: …`, `fix(webmcp): …`), because the squash commit takes the title and release-please builds the changelog and version from it.
- The Penpot redesign (drafted as v5) lands on `v4` before v4 launches; see `docs/plans/redesign-on-v4.md`. A `v5` branch starts with the next redesign after launch. Releases are tagged `v4.x.y` by merging the release pull request that release-please keeps open; never tag by hand.

## Ask the owner first

- Changing Vercel's production branch, the `wlovo.vercel.app` alias, environment variables or project settings.
- Changing GitHub repository settings, rulesets or visibility.
- Adding a runtime dependency or an outside service.
- Rewriting published history (force pushes, deleting branches or tags).
