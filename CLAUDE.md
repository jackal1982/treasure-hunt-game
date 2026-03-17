# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Interactive Treasure Box Game — a React single-page app where players click on 3 treasure chests to find treasure (+$100) or skeletons (-$50). The game ends when treasure is found or all boxes are opened. Supports user registration/login with score persistence via SQLite.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start Vite dev server on port 3000 (auto-opens browser)
- `npm run server` — start Express backend on port 3001
- `npm run dev:all` — start both frontend and backend concurrently
- `npm run build` — production build to `build/` directory

No test runner or linter is configured.

## Architecture

- **Vite + React 18 + TypeScript** with SWC for fast compilation
- **Single-component app**: all game logic lives in `src/App.tsx` (state management via `useState`/`useEffect`)
- **UI library**: shadcn/ui components in `src/components/ui/` built on Radix UI primitives + Tailwind CSS v4
- **Animations**: `motion` (Framer Motion) for chest open/flip animations
- **Path alias**: `@` maps to `src/` (configured in `vite.config.ts`)
- **Versioned import aliases**: shadcn/ui components import packages with version suffixes (e.g., `@radix-ui/react-dialog@1.1.6`). Vite aliases in `vite.config.ts` remap these to unversioned packages. When adding new shadcn components, follow this same pattern.
- **Utility**: `cn()` helper in `src/components/ui/utils.ts` for merging Tailwind classes
- **Styling**: Tailwind with CSS custom properties defined in `src/styles/globals.css`; base styles imported via `src/index.css`
- **Static assets**: images in `src/assets/`, audio files in `src/audios/`
- `src/components/figma/ImageWithFallback.tsx` — image component with error fallback (from Figma export)
- `src/guidelines/Guidelines.md` — placeholder for design system rules (currently empty/template)

### Backend

- **Express.js** server in `server/` (port 3001), proxied via Vite dev server (`/api` → localhost:3001)
- **SQLite** via `better-sqlite3` — database stored in `server/data/game.db` (gitignored)
- **Auth**: JWT (stateless, stored in localStorage), passwords hashed with `bcryptjs`
- **API routes**: `server/routes/auth.ts` (register/login), `server/routes/scores.ts` (score CRUD)
- **Frontend auth**: `src/hooks/useAuth.ts` (AuthProvider context), `src/api/client.ts` (fetch wrapper with JWT)
- **UI components**: `AuthDialog.tsx` (login/register), `UserMenu.tsx` (top-right user menu), `ScoreHistory.tsx` (score table)
