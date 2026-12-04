# Deployment guide — React Workshop

## Recommended architecture (one repo, three deployable services)

Keep **one GitHub repository**. Deploy **three services** from it:

1. **Frontend hub**: one Vercel project rooted at the **repository root**. It runs `npm run build` and publishes `dist/`. The root build consolidates TP1–TP7, the TP8 overview page, the MERN frontend preview, Reels and portfolio. Paths are `/tp1/` … `/tp8/`, `/mern/`, `/reels/` and `/portfolio/`. React Router TP5 and MERN deep links use `vercel.json` rewrites.
2. **TP8 Express/EJS backend**: its own Node/Express service rooted at `apps/tp8/`. It serves `/`, `/shop`, and `/api/users` live. The frontend hub's `/tp8/` page is *only a course overview*, not a live Express server.
3. **MERN Express API**: its own Node service rooted at `apps/mern-server/`, with `MONGODB_URI` and `CORS_ORIGIN` injected as server-side environment variables. Configure a managed MongoDB database (e.g., MongoDB Atlas) or a private MongoDB instance. The API routes are `/api/mern/health`, `/api/mern/users`, `/api/mern/products`.

All three may be created as separate Vercel projects pointing at the **same GitHub repository**, each with a different Root Directory. Alternatively host the Node services on a Node-capable provider and keep the frontend on Vercel.

### Critical distinction: the MERN demo vs connected mode

Without `VITE_API_URL`, `/mern/` renders an explicitly labeled in-memory demo. This is fine for the public academic portfolio but does **not** demonstrate MongoDB persistence.

To make MERN use the live API, set **`VITE_API_URL=https://<your-mern-api-host>/api/mern` on the frontend Vercel project**, then rebuild/redeploy the frontend. Vite embeds this public URL at build time. It is **not a secret**. Configure the backend's `CORS_ORIGIN` to the exact frontend origin and verify it with a browser. Never place `MONGODB_URI` inside a Vite environment variable.

**Security**: The teaching-oriented MERN CRUD API currently has no authentication/authorization. Do not put personal data into it or expose it as an unrestricted production database. Before public write access, implement real authentication and authorization, or keep the API private; CORS alone does not prevent direct HTTP requests. Use a dedicated test/demo database.

### Suggested Vercel frontend project settings

- Import **bassem-ch007/Workshop--react** as a Vercel project.
- Root Directory: repository root (leave default).
- Framework preset: Other, if framework auto-detection does not fit this multi-Vite build.
- Install command: `npm install`.
- Build command: `npm run build`.
- Output directory: `dist`.
- Node version: 22 or another version compatible with the repository engines.
- Keep the checked-in root `vercel.json`. Vercel checks real files before fallback rewrites, so assets are served normally and SPA deep routes fall back to the correct app HTML.
- First deploy without a live MERN API; verify `/tp1/`–`/tp7/`, `/tp5/destinations/2`, `/mern/users`, `/reels/`, `/portfolio/`, and static JS/image asset responses.

### Node service settings

- TP8: set Root Directory `apps/tp8`; use the Express framework/runtime and `server.js` entrypoint (or a Node hosting service running `npm start`); inject `PORT` only for traditional persistent Node hosting. Verify `GET /api/users`, `POST /api/users` and `GET /shop` on its **own domain**.
- MERN: set Root Directory `apps/mern-server`; configure `MONGODB_URI` and `CORS_ORIGIN`. Verify `GET /api/mern/health` returns `{"status":"ok"}`, then test user and product CRUD. The API should not be publicly writeable without authentication.
- When importing apps rooted in workspace subfolders, ensure Vercel can install the required workspace dependencies; if your project cannot access the root workspace, explicitly enable the provider's setting to include source files outside Root Directory or use a provider with monorepo-aware install/build settings.

### If one public domain must also serve live backends

The lowest-complexity starting point is *one domain for the frontend* and *separate backend domains*.

Later, add explicit root-level proxy rewrites, **before** SPA catch-alls, to forward API routes to the hosted services, and configure the browser client accordingly. Avoid routing `/tp8/` to the backend unless you redesign the static course overview links.

### Verification commands

From the repository root:

```bash
npm install
npm run test -w @workshop/tp8
npm run test -w @workshop/mern-server
npm run build
# For real MongoDB integration tests only, point to an isolated database:
MONGODB_URI=mongodb://127.0.0.1:27017/workshop_integration_test npm run test:integration -w @workshop/mern-server
```

GitHub Actions now starts a disposable MongoDB service for integration testing, in addition to its existing Chromium browser checks. Passing CI does not prove external DNS, production database credentials, hosting environment configuration, or public security.
