---
type: Guide
title: Execution plans
description: When to write an execution plan for multi-step work, and the sections it keeps up to date.
tags: [process, planning, agents]
status: stable
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
sources:
  - id: execplans
    resource: https://developers.openai.com/cookbook/articles/codex_exec_plans
    title: Using PLANS.md for multi-hour problem solving
---

# Execution plans

Write an execution plan before a change that spans several pull requests, a refactor across layers, or a redesign such as v5. A single small change doesn't need one. The format follows OpenAI's ExecPlans.[^execplans]

## Where plans live

One plan per file in `docs/plans/`, with frontmatter `type: Plan`, `status: draft` while it's being worked on, and `status: deprecated` once it's done or dropped. List it in [the plans index](index.md) and add a line to [the log](../log.md).

## Sections

- **Purpose:** what a visitor or the owner gets when it's done.
- **Context:** the files, decisions and constraints that matter, with links to [decision records](../decisions/).
- **Plan of work:** the steps, each small enough for one pull request.
- **Validation:** the commands and checks that prove each step works.
- **Progress:** a checklist with dates, kept current as work happens.
- **Surprises and discoveries:** what turned out differently, with short evidence.
- **Decision log:** each choice made along the way, its reason and its date. A choice that should outlast the plan becomes a decision record.
- **Outcome:** what shipped, what didn't and what was learned, written when the plan ends.

The last four are living sections: update them in the same pull request as the work.

[^execplans]: Using PLANS.md for multi-hour problem solving
