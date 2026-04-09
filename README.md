# Hanejac Movie Review Website

A minimalist, statically-generated movie review site built with React and TypeScript. Design inspired by [rekt.news](https://rekt.news/).

## Tech Stack

- **Vite + React + TypeScript** with pnpm
- **Tailwind CSS** — black and white minimalist theme with dark mode toggle
- **Markdown** — reviews stored as `.md` files with YAML frontmatter
- **Fuse.js** — client-side fuzzy search
- **GitHub Pages** — fully static deployment via GitHub Actions

## Getting Started

```bash
pnpm install
pnpm dev
```

## Adding a Review

Create a new `.md` file in `content/reviews/`:

```yaml
---
title: "Movie Title"
slug: "movie-title"
date: "2026-04-09"
rating: 8.5
image: "/images/reviews/movie-title.jpg"
excerpt: "A short summary shown on the landing page."
tags:
  - Genre
director: "Director Name"
year: 2024
runtime: 120
---

Review body in Markdown goes here...
```

Add the banner image to `public/images/reviews/` matching the slug. The build step generates the index automatically.

## Build

```bash
pnpm build     # generates review index, type-checks, and builds to dist/
pnpm preview   # preview the production build locally
```

## Project Structure

```
content/reviews/       Markdown review files
public/images/reviews/ Banner images (one per review, named by slug)
scripts/               Build-time index generation
src/
  components/          Layout, review cards, search, pagination
  hooks/               Data fetching, search, theme toggle
  pages/               HomePage, ReviewPage, NotFoundPage
```

## Deployment

Pushes to `main` auto-deploy to GitHub Pages via `.github/workflows/deploy.yml`.
