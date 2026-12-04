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

The **Vercel static build** produces `dist/` with the portal, TP1 landing (`/tp1/`) and three independent TP1 application routes (`/tp1/student-space/`, `/tp1/tasty-moments/`, `/tp1/my-store/`), the other frontend routes `/tp2/` through `/tp7/`, Instagram Reels at `/social/` (legacy `/reels/` redirects there), and `/portfolio/`. TP8 (Express/EJS) and MERN (Express/MongoDB) remain in this repository for **local execution with Docker Compose**, not in the Vercel output. The portal and portfolio link to their GitHub source rather than claiming that the live backends exist.

## MERN

The reference is [FatmaBenAissa/MERN-FIGL3](https://github.com/FatmaBenAissa/MERN-FIGL3). The rebuilt models preserve original user fields (name, img, age, email, isAdmin) and product fields (nameproduct, price), with improved validation/error responses and environment-based configuration.

1. Start MongoDB locally.
2. Copy `apps/mern-server/.env.example` to `apps/mern-server/.env` and set `MONGODB_URI` / CORS.
3. Run `npm run dev -w @workshop/mern-server`.
4. Copy `apps/mern/.env.example` to `apps/mern/.env` and set `VITE_API_URL` to the backend base.
5. Run `npm run dev -w @workshop/mern`.

**Security:** This is an academic CRUD project and has no authentication. Do not expose unrestricted write endpoints publicly. Never commit MongoDB secrets.

## CI and deployment

GitHub Actions builds every static application and checks the backend. The root `vercel.json` deploys only static frontend assets in `dist/`. Use Vercel project root `/`, Framework Preset **Other**, Build Command `npm run build`, and Output Directory `dist`. TP8 and MERN backends are reserved for local Docker Compose; they are still validated in GitHub Actions. Vercel deployment requires your own connected Vercel project; a green GitHub CI run does not verify it.

## Assignment compliance

See [docs/requirements-audit.md](docs/requirements-audit.md) for a TP-by-TP mapping and verification boundaries. The source of truth is the eight professor TP PDFs. Original `TastyMoments`, `FIFA-App`, `food-app`, `Instagram-Reels` repositories remain untouched.
