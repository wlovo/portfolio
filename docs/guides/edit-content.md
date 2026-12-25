---
type: Guide
title: Edit site content
description: Change text, projects or experience by editing the JSON in src/content, not components.
tags: [content]
status: stable
generated: { by: "agent:claude-code", at: "2026-12-25T23:55:00Z" }
---

# Edit site content

1. Edit the right file in `src/content/`: `site.json` (name, role, résumé), `about.json`, `experience.json`, `projects.json`, `archive.json`, `education.json` or `skills.json`.
2. If you add a field, add it to the matching schema in `src/lib/content/schema.ts`; see [the content layer decision](../decisions/0004-zod-json-content-layer.md).
3. Images go in `public/` with their metadata stripped, for example `magick input.jpg -strip -resize 640x640 public/name.webp`. CI rejects images with EXIF or GPS data.
4. Run `npm run test:coverage` and `npm run build`. The content tests check slugs, links and image paths.
