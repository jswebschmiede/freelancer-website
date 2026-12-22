# Freelancer Website

Portfolio and service site (jswebforge.de), German-language content. Astro 7 with the Node adapter, Tailwind CSS v4 + daisyUI 5, TypeScript, MDX.

## Commands

- `pnpm dev`: dev server
- `pnpm check`: type check with `astro check`, also runs in GitHub Actions (`.github/workflows/check.yml`)
- `pnpm build`: production build (no tests or linter configured)
- `pnpm exec prettier --write <file>`: format changed files

Use pnpm 10, the version pinned in `Dockerfile`.

## Architecture

- `output: 'server'`: every page in `src/pages/` sets `export const prerender = true`. Only the endpoints in `src/pages/api/` run on demand.
- Pages use `src/layouts/PageLayout.astro` (header, footer), which wraps `BaseLayout.astro` (head, global CSS, scripts).
- Homepage copy lives in data files: `src/agentur.ts` (services, steps, tech stack), `src/faqs.ts` (FAQ), `src/config.ts` (navigation, footer links). Section headings and intros are in `src/pages/index.astro`.
- Portfolio projects are MDX files in `src/content/projects/`, rendered by `src/pages/projekte/[...slug].astro`.
- Environment variables are declared in the `env.schema` of `astro.config.mjs`. Add new ones there and to `.env.example`.

## Imports

Use the path aliases. Two of them point to a `components` subfolder:

- `@components/` → `src/components/`
- `@layouts/` → `src/layouts/`
- `@scripts/` → `src/scripts/components/`
- `@styles/` → `src/styles/components/`

Aliases are defined in both `astro.config.mjs` and `tsconfig.json`; keep them in sync.

## Styling

- Style with Tailwind utilities and daisyUI classes, mobile first.
- Tailwind v4 is configured in CSS: theme colors, fonts, and custom utilities are in `src/styles/global.css`. There is no `tailwind.config.*`.
- Use theme colors (`primary`, `accent`, `base-100`, ...) instead of hard-coded values. The site only has a dark theme.
- Put CSS that utilities cannot express in `src/styles/components/`, and import it in `global.css` or in the component that needs it. Otherwise it has no effect.

## Code Conventions

- Write new scripts in TypeScript.
- Add English JSDoc to functions and methods. Skip comments on simple, self-explanatory code.
- Write commit messages in English, as Conventional Commits: `feat(projects): add ...`.
