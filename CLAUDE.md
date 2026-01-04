# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MojiArt is a monorepo for searching and copying kaomoji (顔文字) and ASCII art. It consists of two workspaces:
- **raycast/** - Raycast extension for macOS
- **docs/** - Nuxt/Docus-based website with API endpoint

The `arts/` directory contains the source Markdown files (with frontmatter) for all kaomoji and ASCII art, shared between both workspaces.

## Development Commands

```bash
# Root-level workspace commands
npm run raycast:dev     # Start Raycast extension in dev mode
npm run raycast:build   # Build Raycast extension
npm run docs:dev        # Start docs site in dev mode
npm run docs:build      # Build docs site

# Raycast workspace (from raycast/)
npm run dev             # ray develop
npm run build           # ray build
npm run lint            # ray lint
npm run fix-lint        # ray lint --fix

# Docs workspace (from docs/)
npm run dev             # nuxt dev --extends docus
npm run build           # nuxt build --extends docus
```

## Architecture

### Data Flow
1. Markdown files in `arts/kaomoji/` and `arts/aa/` define the art data (frontmatter + body)
2. Nuxt Content in docs/ reads these files and exposes `/api/v1/arts` endpoint
3. Raycast extension fetches from the API with local caching

### Raycast Extension Structure (raycast/src/)
- **Commands**: `search-ascii-art.tsx` (search) and `generate-aa.tsx` (text to ASCII art via figlet)
- **Components**: Organized by command (`components/search/`, `components/generate/`)
- **Hooks**: Feature-specific hooks (`hooks/search/`, `hooks/generate/`, `hooks/shared/`)
- **Data**: API fetching with LocalStorage caching (`data/api.ts`, `data/fonts.ts`)
- **Types**: Core type definitions (`types/index.ts`)
- **Constants**: Centralized config, strings, shortcuts, storage keys

### Key Types (raycast/src/types/index.ts)
- `ItemType`: "kaomoji" | "aa"
- `Category`: string (dynamically derived from API data)
- `Kaomoji`: Main data interface with text, localized name, keywords, type, category

### Adding New Art
Add a Markdown file to `arts/kaomoji/` (1-line) or `arts/aa/` (multi-line):
```md
---
name:
  ja: にっこり
  en: Smile
keywords:
  - smile
  - happy
category: emotion
---
(^_^)
```
The art text goes in the body (after the frontmatter), which preserves leading whitespace for center-aligned ASCII art.

### File Naming Convention
Use 2-word kebab-case names to avoid conflicts:

| Pattern | Example |
|---------|---------|
| {subject}-{action/state} | `duck-scream.md`, `cat-sleeping.md` |
| {subject}-{type} (decorations) | `line-arrow.md`, `box-rounded.md` |
| Meme names as-is | `lgtm.md`, `orz.md`, `kita.md` |

Categories are dynamically derived from the API data. Common categories include: emotion, greeting, action, reaction, animal, character, people, food, symbol, decoration, meme, status. The "generated" category is used for user-created ASCII art from the generate command.
