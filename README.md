# Jaideep Singh — Portfolio

Personal portfolio site built with React, TypeScript, and Vite. Deployed to GitHub Pages at [jaid33p.github.io](https://jaid33p.github.io).

## Stack

- React 19 + TypeScript
- Vite
- Inline-styled components with a shared design-token module (`src/tokens.ts`)
- IntersectionObserver-based scroll-in animations (`src/hooks/useInView.ts`)

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build
npm run lint      # oxlint
npm run deploy    # build and publish dist/ to the gh-pages branch
```

## Structure

- `src/data/portfolio.ts` — all content (experience, projects, skills, education, contact links). Edit this file to update the site's copy.
- `src/components/` — one component per section.
- `src/tokens.ts` — shared colors/shadows/card styles.
