# Amapiano Vocabulary

A sourced glossary of Amapiano dance steps, styles, production terms, and scene slang. Each entry includes a plain-language definition, aliases, cited sources, and links to original demonstration videos.

Live site: `https://manification10.github.io/amapiano-vocabulary-builder/`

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

- Every published entry needs at least one credible source.
- Video links point to the original creator. Nothing is rehosted.
- Categories: `dance-step`, `style`, `production`, `slang`, `culture`.
- Aliases cover alternate spellings and common names.

## Deploy

GitHub Actions runs checks on pull requests and deploys `main` to GitHub Pages. The Astro site uses the project base path `/amapiano-vocabulary-builder`.

## Design

The design and content model are in `docs/design.md`.
