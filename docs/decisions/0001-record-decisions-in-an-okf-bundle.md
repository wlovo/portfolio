---
type: Decision
title: Record decisions in an OKF knowledge base
description: Keep architecture decisions, plans and guides as an OKF v0.3 bundle in docs/, so people and agents can search and navigate them.
tags: [process, documentation, okf]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-25"
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
sources:
  - id: okf-spec
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md
    title: Open Knowledge Format specification
  - id: adr-agents
    resource: https://oreilly.com/radar/coding-agents-love-decision-records/
    title: Coding agents love decision records
---

# Record decisions in an OKF knowledge base

## Context

Agents and people working on this repo need the reasons behind it, not only the code. AGENTS.md holds rules; it shouldn't grow into a history of every choice.

## Decision

- `docs/` is an [Open Knowledge Format](https://github.com/open-knowledge-format/open-knowledge-format) v0.3 bundle.[^okf-spec] Every document has YAML frontmatter with a `type`, a `title`, a one-line `description` and a `status`, and each directory has an `index.md` that lists it.
- Decisions live in `docs/decisions/`, one per file, numbered. Each holds the decision in force, not its history; git keeps the history.[^adr-agents]
- `x-adr-status` is `accepted`, `proposed` or `superseded`. Accepted decisions bind changes to the repo. A superseded decision also sets OKF `status: deprecated` and `superseded_by`.
- `generated` records who wrote a document and `verified` records who checked it, so a reader can tell agent-written text from text the owner has reviewed.
- `npm run check:docs` validates the bundle in CI and before each commit.

## Consequences

- A change that conflicts with an accepted decision starts by proposing a change to that decision.
- Durable choices made in a pull request get a decision record in the same pull request.

[^okf-spec]: Open Knowledge Format specification

[^adr-agents]: Coding agents love decision records
