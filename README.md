# Amappiano Vocabulary Builder

A sourced glossary of Amapiano dance steps, styles, production terms, and scene slang. Phase 1 ships definitions, aliases, cited sources, and links to demonstration videos. Embeds, clip breakdowns, momentum, and origin profiles follow in later phases.

Live site: `https://manification10.github.io/amappiano-vocabulary-builder/`

## Local development

```sh
npm install
npm run dev
```

Build and validate:

```sh
npm run build
```

## Content

Entries live in `src/content/terms/*.md` and validate against `src/content.config.ts`.

- Every published entry needs at least one credible source. The current seed set uses three per entry.
- Video links point to the original creator. Nothing is rehosted.
- Categories: `dance-step`, `style`, `production`, `slang`, `culture`.
- Aliases cover alternate spellings and common names.

## Deploy

GitHub Actions runs checks on pull requests and deploys `main` to GitHub Pages. The Astro site uses the project base path `/amappiano-vocabulary-builder`.

## Design

The phased design and content model are in `docs/design.md` on the `design/mvp` branch, tracked in PR #1.
