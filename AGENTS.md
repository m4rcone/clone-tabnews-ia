# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

Clone of https://tabnews.com.br built for the https://curso.dev course, developed with AI agents. Stack: Next.js (App Router) + React, plain JavaScript (no TypeScript). Content is in Portuguese (`lang="pt-BR"`).

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — run ESLint (flat config in `eslint.config.mjs`, using `eslint-config-next/core-web-vitals`)
- `npm run format` — format with Prettier (`npm run format:check` only checks); `eslint-config-prettier` keeps ESLint from flagging formatting

## Structure

- Routes live in `app/`. `app/layout.js` is the root layout (metadata and `<html lang="pt-BR">`); `app/page.js` is the home page.
