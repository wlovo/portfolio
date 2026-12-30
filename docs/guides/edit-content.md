---
type: Guide
title: Edit site content
description: Change text, projects or experience by editing the JSON in src/content, not components.
tags: [content]
status: stable
generated: { by: "agent:claude-code", at: "2026-12-30T05:30:00Z" }
---

# Edit site content

1. Edit the right file in `src/content/`: `site.json` (name, production URL, role, résumé, footer contact copy), `home.json` (home page headline, stats, featured projects, agents card), `resume.json` (résumé summary, focus, location and skill groups), `about.json` (About page greeting, bio, quick facts and links), `experience.json`, `projects.json`, `archive.json`, `education.json` or `skills.json`. In `home.json`, `{years}` becomes the years since `site.startDate`.
   - `experience.json` jobs can carry short home-page versions: `period`, `highlights` and `featuredTags`. `projects.json` entries can carry a card `summary`, a terminal-style `cover`, a `category` for the projects page filter (`ai`, `web` or `research`; without one a project shows only under All), and `featured: true` for the one project shown large at the top. Add a `caseStudy` (intro, overview, build, glance facts, and optionally files, a code excerpt and quality checks) to give a project its own page at `/projects/<slug>`; for this repository, `npm test` checks that the files and code lines it shows really exist.
2. If you add a field, add it to the matching schema in `src/lib/content/schema.ts`; see [the content layer decision](../decisions/0004-zod-json-content-layer.md).
3. Images go in `public/` with their metadata stripped, for example `magick input.jpg -strip -resize 640x640 public/name.webp`. CI rejects images with EXIF or GPS data.
4. Run `npm run test:coverage` and `npm run build`. The content tests check slugs, links and image paths.
