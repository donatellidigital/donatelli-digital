# Repository Guidelines

Whatever action you can do yourself, please do yourself. This includes starting apps and performing verification.

## Project Structure & Module Organization

This is a Next.js 15 App Router project written in TypeScript.

- `app/` contains routes, layouts, global styles, and server endpoints. The contact form API lives at `app/api/contact/route.ts`.
- `components/` contains shared UI components; page-level sections belong in `components/sections/`.
- `public/` stores static images, logos, textures, and other browser-served assets.
- The `@/*` TypeScript alias resolves from the repository root. Prefer imports such as `@/components/ContactModal`.

Keep route-specific code near its route. Extract reusable interface elements into `components/` and avoid putting business logic in presentation-only sections.

## Build, Test, and Development Commands

- `npm install` installs dependencies from `package-lock.json`.
- `npm run dev` starts the local development server at `http://localhost:3000`.
- `npm run build` creates and validates the production build.
- `npm run start` serves a completed production build.
- `npm run lint` runs ESLint with the Next.js Core Web Vitals and TypeScript rules.

Run `npm run lint` and `npm run build` before opening a pull request.

## Coding Style & Naming Conventions

Use two-space indentation, semicolons, single quotes in TypeScript/TSX, and strict TypeScript types. Name React components and component files in PascalCase (`ContactModal.tsx`), route folders in lowercase, and variables/functions in camelCase.

Use functional React components. Add `'use client'` only when browser APIs, state, effects, or event handlers require it. Prefer Tailwind CSS utility classes and existing CSS variables from `app/globals.css`; keep responsive behavior explicit, including checks at 320px.

## Testing Guidelines

No automated test framework or coverage threshold is currently configured. Until one is added, treat linting, production builds, and focused browser checks as required validation. Test changed UI at desktop, tablet, and mobile widths, especially 320px, and exercise contact-form and navigation interactions.

If tests are introduced, colocate them as `*.test.ts` or `*.test.tsx` beside the code they cover and add the corresponding command to `package.json`.

## Commit & Pull Request Guidelines

History uses short, direct summaries such as `mobile modal fix` and `case studies added`. Keep each commit focused and use a concise imperative description.

Pull requests should explain the user-visible change, list validation performed, link any relevant issue, and include before/after screenshots for visual work. Call out new environment variables or API behavior explicitly.

## Security & Configuration

Store `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE_ID`, and `AIRTABLE_API_TOKEN` in `.env.local`. Never commit `.env*` files, credentials, or production customer data.
