# CLAUDE.md

## Project Overview

Hanejac is a fully static movie review website built with Vite + React + TypeScript. Reviews are markdown files with YAML frontmatter, compiled into a JSON index at build time. Deployed to GitHub Pages.

## Commands

- `pnpm dev` — start dev server (generates index first)
- `pnpm build` — full production build (generate index → type-check → bundle)
- `pnpm lint` — run ESLint
- `pnpm generate-index` — regenerate `public/reviews-index.json` from `content/reviews/*.md`
- `pnpm preview` — preview production build locally

## Architecture

- **Reviews** live in `content/reviews/*.md` with YAML frontmatter (title, slug, date, rating, image, excerpt, tags, director, year, runtime)
- **Build script** (`scripts/generate-index.ts`) reads all markdown files, extracts frontmatter into `public/reviews-index.json`, and copies `.md` files to `public/reviews/` for runtime fetching
- **Landing page** fetches `reviews-index.json` for the card grid; individual review pages fetch their `.md` file on demand
- **Routing**: React Router with `/` (home) and `/reviews/:slug` (review page)
- **Search**: Fuse.js client-side fuzzy search over title, director, tags, excerpt
- **Theme**: CSS custom properties with `[data-theme="dark"]` override; toggle persisted in localStorage

## Style Conventions

- Minimalist black and white aesthetic inspired by rekt.news
- Roboto Mono font throughout
- Internal links use opacity fade on hover, underline is reserved for external links
- Tailwind CSS v4 with custom theme colors defined in `src/index.css` under `@theme`
- No color accents — differentiation via font weight and opacity

## Key Files

- `src/index.css` — theme variables (light + dark), global styles, prose styling
- `src/hooks/useTheme.ts` — dark mode toggle hook
- `src/hooks/useReviewIndex.ts` — fetches and caches the review index
- `src/hooks/useReviewContent.ts` — fetches individual review markdown at runtime
- `src/hooks/useSearch.ts` — Fuse.js search wrapper
- `scripts/generate-index.ts` — build-time index generator
- `content/reviews/` — source of truth for all review data

## Notes

- Uses pnpm, not npm
- `public/reviews-index.json` and `public/reviews/` are generated artifacts — gitignored
- `front-matter` package is used client-side (no Node deps); `gray-matter` is used in the build script
- `vite.config.ts` sets `base: '/movie-review/'` for GitHub Pages
