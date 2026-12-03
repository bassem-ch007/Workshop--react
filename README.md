# React Workshop — FIGL3 (2026–2027)

A single workspace for the eight university React/Express practical assignments, the MERN coursework project, and a final portfolio.

## Source-of-truth

Assignments: TP1–TP8 supplied by the course instructor. MERN reference: [FatmaBenAissa/MERN-FIGL3](https://github.com/FatmaBenAissa/MERN-FIGL3).

## Existing work to preserve

| Module | Source | Status |
| --- | --- | --- |
| TP1 recipes | [TastyMoments](https://github.com/bassem-ch007/TastyMoments) | Migrated into apps/tp1; all four exercises implemented (exercise 3 preserved) |
| TP2 football | [FIFA-App](https://github.com/bassem-ch007/FIFA-App) | Migrated into apps/tp2; exercises 1–4 |
| TP3 food | [food-app](https://github.com/bassem-ch007/food-app) | Migrated into apps/tp3; assignment features intact |
| Extra demo | [Instagram-Reels](https://github.com/bassem-ch007/Instagram-Reels) | Static visual prototype; not a numbered TP |

Original repositories remain untouched. Migrate rather than rewrite.

## Work plan

1. TP1–TP3 migrated with source and image assets (shared npm workspace dependency installation; original per-app lockfiles not copied). Additional Reels demo is still in its source repository. Complete outstanding TP1 exercises.
2. Implement Travel Destinations once for TP4 (Hooks + React-Bootstrap modal) and TP5 (React Router 6.3.0); expose links from both modules.
3. TP6 Game Library built with Redux Toolkit CRUD and filters.
4. Build TP7 ContactBook with Axios and JSONPlaceholder.
5. Build TP8 Express and EJS separately from frontend bundles.
6. Adapt the instructor's MERN project with secure environment variables and robust API error handling.
7. Build the final portfolio and host frontend routes on Vercel.

## Running locally

Use Node.js 22 or newer and `npm install` at the repository root. To run a single app, use `npm run dev -w @workshop/tp1`, `npm run dev -w @workshop/tp2`, or `npm run dev -w @workshop/tp3`. Run `npm run build` to generate the consolidated Vercel-compatible `dist` directory. No deployment is implied until a Vercel project is configured.

## Architecture

Use npm workspaces under `apps/` and a root orchestration build. Each frontend app must support a distinct Vite `base` prefix, and the Vercel output will contain nested static SPA assets. Do not add independent frontend apps directly to the root app; avoid global CSS collisions. TP4 and TP5 share one app. TP8's Express/EJS server is a separate Node runtime; MERN requires a separate backend/database deployment.

Path targets: `/tp1/`, `/tp2/`, `/tp3/`, `/tp4/`, `/tp5/`, `/tp6/`, `/tp7/`, `/tp8/`, `/mern/`, `/reels/`, and `/portfolio/`.

## Quality requirements

- Source requirements first; new libraries only when they help meet those requirements.
- Responsive, accessible UI with loading/empty/error states where relevant.
- ESLint and build validation in CI before deployment.
- No committed tokens, passwords, MongoDB URIs containing credentials, or private keys.
- Keep academic demos identifiable as demos (no fake live sports data or production APIs).
