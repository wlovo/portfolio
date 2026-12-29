---
type: Guide
title: Use shadcn/ui with coding agents
description: How Claude Code, Cursor, VS Code and Codex get shadcn's MCP server, agent skill and docs in this repo, and the CLI commands to add or update a component.
tags: [ui, agents, mcp, shadcn]
status: stable
generated: { by: "agent:claude-code", at: "2026-12-29T04:45:00Z" }
sources:
  - id: shadcn-mcp
    resource: https://ui.shadcn.com/docs/mcp
    title: shadcn MCP server
  - id: llms
    resource: https://ui.shadcn.com/llms.txt
    title: shadcn llms.txt
  - id: cli
    resource: https://ui.shadcn.com/docs/cli
    title: shadcn CLI
---

# Use shadcn/ui with coding agents

The UI is built with shadcn/ui; see [the decision](../decisions/0009-shadcn-ui-on-base-ui.md). The repository already holds what Claude Code needs; other editors take one command each.

## Claude Code

Nothing to install beyond `npm ci`.

- **MCP server:** `.mcp.json` starts `shadcn mcp` from the repo's pinned CLI.[^shadcn-mcp] Claude Code asks once whether to trust the project's MCP servers; approve `shadcn`, then check it with `/mcp`.
- **Skill:** `.claude/skills/shadcn/` loads when a task touches components, theming or the shadcn CLI.
- **Docs:** agents read [shadcn's llms.txt](https://ui.shadcn.com/llms.txt)[^llms] and run `npx shadcn docs <component>`, as `AGENTS.md` says.

## Other editors

| Editor               | Setup                                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Cursor               | `npx shadcn mcp init --client cursor`, then turn the server on in Cursor Settings                                        |
| VS Code with Copilot | `npx shadcn mcp init --client vscode`, then press Start in `.vscode/mcp.json`                                            |
| OpenCode             | `npx shadcn mcp init --client opencode`                                                                                  |
| Codex                | Add `[mcp_servers.shadcn]` with `command = "npx"` and `args = ["shadcn", "mcp"]` to `~/.codex/config.toml`, then restart |

The skill installs for another agent with `npx skills add shadcn/ui --skill shadcn --agent <agent>`. Commit what these write only if it holds no secrets.

## CLI commands

| Command                           | What it does                                               |
| --------------------------------- | ---------------------------------------------------------- |
| `npx shadcn info --json`          | Framework, Tailwind version, base library, installed parts |
| `npx shadcn docs button`          | Docs, code and example links for one component             |
| `npx shadcn add button --dry-run` | The files an add would write, without writing them         |
| `npx shadcn add button --diff`    | Your copy compared with the registry's current one         |

After an add, run `npm run format` and the usual checks; the CLI writes shadcn's own code style.[^cli]

## Design files

The design lives in the owner's Penpot file, whose token sets use the same names as `src/app/globals.css`. Keep the two in step when a color changes. Penpot's MCP plugin pauses when its browser tab is in the background, so keep that tab in a window of its own while an agent works in it.

[^shadcn-mcp]: shadcn MCP server

[^llms]: shadcn llms.txt

[^cli]: shadcn CLI
