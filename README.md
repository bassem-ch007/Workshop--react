# React Workshop — FIGL3 2026–2027

Single npm-workspaces monorepo delivering eight complete university TP mini-projects, an adapted full-stack MERN project, the existing Instagram Reels prototype and a final software engineering portfolio.

## Applications

| Project | Workspace | Primary concepts |
| --- | --- | --- |
| TP1 | `apps/tp1` | JSX, components, CSS, React-Bootstrap, mini store |
| TP2 | `apps/tp2` | Props, reusable cards, `.map()`, FIFA mini app |
| TP3 | `apps/tp3` | `useState`, category filters, favorites, themes |
| TP4 | `apps/tp4` | Hooks, search/rating filter, add modal |
| TP5 | `apps/tp5` | Router v6.3.0, pages, links, `useParams`, `useNavigate` |
| TP6 | `apps/tp6` | Redux Toolkit game CRUD |
| TP7 | `apps/tp7` | Axios, JSONPlaceholder, loading/error/retry |
| TP8 | `apps/tp8` | Node Express router, GET/POST, Postman and EJS |
| MERN | `apps/mern` + `apps/mern-server` | React Router, Redux, Axios, Express and MongoDB |
| Reels | `apps/reels` | Migrated visual prototype; original two local videos |
| Portfolio | `apps/portfolio` | React project gallery with category filters |

**TP4 and TP5 are separate projects** and maintain their own data and components. TP5 is a standalone extension of the travel concept; there is no runtime dependency on TP4.

## Run

Node.js 22+, npm. From the root:

```bash
npm install
npm run dev -w @workshop/tp4
npm run dev -w @workshop/tp5
npm run dev -w @workshop/tp7
npm run dev -w @workshop/tp8
npm run dev -w @workshop/mern
npm run dev -w @workshop/mern-server
npm run dev -w @workshop/portfolio
npm run build
```

The consolidated build produces `dist/` with a landing portal plus isolated frontend subpaths `/tp1/` through `/tp8/`, `/mern/`, `/reels/`, `/portfolio/`. `apps/tp8` is an actual Node/EJS server, while its deployed static `/tp8/` route is **only a backend overview**. Likewise, `/mern/` defaults to an **in-memory demo** unless a hosted backend is configured. These limitations are labeled rather than hidden.

## MERN

The reference is [FatmaBenAissa/MERN-FIGL3](https://github.com/FatmaBenAissa/MERN-FIGL3). The rebuilt models preserve original user fields (name, img, age, email, isAdmin) and product fields (nameproduct, price), with improved validation/error responses and environment-based configuration.

1. Start MongoDB locally.
2. Copy `apps/mern-server/.env.example` to `apps/mern-server/.env` and set `MONGODB_URI` / CORS.
3. Run `npm run dev -w @workshop/mern-server`.
4. Copy `apps/mern/.env.example` to `apps/mern/.env` and set `VITE_API_URL` to the backend base.
5. Run `npm run dev -w @workshop/mern`.

**Security:** This is an academic CRUD project and has no authentication. Do not expose unrestricted write endpoints publicly. Never commit MongoDB secrets.

## CI and deployment

GitHub Actions builds every static application and checks the backend. The `vercel.json` deploys only the static `dist/` subtree. Backend services need separately provisioned Node hosting (and MongoDB for MERN). Vercel installation/deployment remains a user-controlled action, not implied by CI success.

## Assignment compliance

See [docs/requirements-audit.md](docs/requirements-audit.md) for a TP-by-TP mapping and verification boundaries. The source of truth is the eight professor TP PDFs. Original `TastyMoments`, `FIFA-App`, `food-app`, `Instagram-Reels` repositories remain untouched.
