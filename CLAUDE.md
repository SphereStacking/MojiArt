# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MojiArt is a collection of kaomoji (顔文字) and ASCII art with a documentation website.

- **arts/** - Source Markdown files for all kaomoji and ASCII art
- **docs/** - Nuxt/Docus-based website with API endpoint

The Raycast extension is maintained separately at [raycast/extensions](https://github.com/raycast/extensions/tree/main/extensions/ascii-art-search).

## Development Commands

```bash
# Docs workspace
npm run docs:dev        # Start docs site in dev mode
npm run docs:build      # Build docs site
npm run docs:generate   # Generate static site
```

## Architecture

### Data Flow
1. Markdown files in `arts/kaomoji/` and `arts/aa/` define the art data (frontmatter + body)
2. Nuxt Content in docs/ reads these files and exposes `/api/v1/arts` endpoint
3. External tools (like Raycast extension) fetch from the API

### Adding New Art
Add a Markdown file to `arts/kaomoji/` (1-line) or `arts/aa/` (multi-line).
Wrap the art text in a code block to preserve leading whitespace:
````md
---
name:
  ja: にっこり
  en: Smile
keywords:
  - smile
  - happy
category: emotion
---
```text
(^_^)
```
````

### File Naming Convention
Use 2-word kebab-case names to avoid conflicts:

| Pattern | Example |
|---------|---------|
| {subject}-{action/state} | `duck-scream.md`, `cat-sleeping.md` |
| {subject}-{type} (decorations) | `line-arrow.md`, `box-rounded.md` |
| Meme names as-is | `lgtm.md`, `orz.md`, `kita.md` |

Categories are dynamically derived from the API data. Common categories include: emotion, greeting, action, reaction, animal, character, people, food, symbol, decoration, meme, status.
