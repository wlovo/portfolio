---
type: Decision
title: Cut releases from Conventional Commits with release-please
description: Pull request titles follow Conventional Commits, and release-please turns the squash commits on v4 into version bumps, a changelog and v4.x.y tags.
tags: [release, git, ci]
status: stable
x-adr-status: accepted
x-adr-date: "2026-12-25"
generated: { by: "agent:claude-code", at: "2026-12-30T16:30:00Z" }
sources:
  - id: release-please
    resource: https://github.com/googleapis/release-please
    title: release-please
---

# Cut releases from Conventional Commits with release-please

## Context

[The version branches decision](0002-version-branches-in-one-repository.md) tags releases `v4.x.y`, but tagging by hand drifts and leaves no changelog.

## Decision

- Pull request titles follow Conventional Commits (`feat:`, `fix:`, `docs:` and so on); a required `pr title` check enforces it. Squash merges make the title the commit message.
- `.github/workflows/release.yml` runs release-please on each push to `v4`. It keeps one release pull request open; merging it bumps `package.json`, updates `CHANGELOG.md`, tags the release and creates a GitHub Release.[^release-please]
- The first release was pinned to `4.0.0` with `release-as`; see [the launch plan](../plans/launch-v4.md). `v4.0.0` is tagged, so the pin is gone and later versions follow the commits.
- `CHANGELOG.md` is generated, so Prettier ignores it. release-please writes `*` bullets and extra blank lines, and formatting its pull request by hand would be needed on every release.

## Consequences

- `feat` commits bump the minor version, `fix` the patch, and a `!` marks a breaking change.
- GitHub Actions needs permission to open pull requests in the repository settings.

[^release-please]: release-please
