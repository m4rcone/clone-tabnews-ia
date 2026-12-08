# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

Clone of https://tabnews.com.br built for the https://curso.dev course, developed with AI agents. Stack: Next.js (App Router) + React + TypeScript (`strict`, config in `tsconfig.json`). TypeScript is pinned to `~6.0` because `typescript-eslint` (pulled in by `eslint-config-next`) only supports `<6.1.0`. Content is in Portuguese (`lang="pt-BR"`).

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — run ESLint (flat config in `eslint.config.mjs`, using `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`)
- `npm run typecheck` — generate Next.js route types and run `tsc --noEmit`
- `npm test` — run `next build`, then Vitest (`vitest.config.mts`); `tests/global-setup.ts` starts `next start` on a free port before the tests and stops it afterwards. Tests live in `tests/**/*.test.ts` and read the server URL with `inject("baseUrl")`
- `npm run format` — format with Prettier (`npm run format:check` only checks); `eslint-config-prettier` keeps ESLint from flagging formatting

## Structure

- Routes live in `app/`. `app/layout.tsx` is the root layout (metadata and `<html lang="pt-BR">`); `app/page.tsx` is the home page. Write new code as `.ts`/`.tsx`.
