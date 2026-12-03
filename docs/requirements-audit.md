# TP requirement audit — FIGL3 2026–2027

Source: TP1–TP8 PDFs provided by the instructor; reviewed against the code in this monorepo. A *source match* establishes implemented code, not a completed browser acceptance test.

| TP | Professor requirement | Code evidence / status |
| --- | --- | --- |
| 1 | Student space JSX/CSS | `apps/tp1/src/exercises/StudentSpace.jsx` — exercise 1 |
| 1 | Header, StudentInfo, Footer components | `StudentSpace.jsx` — exercise 2 |
| 1 | TastyMoments with React-Bootstrap navbar, >=3 cards, footer | `apps/tp1/src/TastyMoments.jsx` — exercise 3, migrated |
| 1 | Mini-store navbar, 3 slide carousel, >=4 products and add-to-cart | `apps/tp1/src/exercises/MiniStore.jsx` — exercise 4 |
| 2 | PlayerCard, PlayersList, props, .map and match components | `apps/tp2/src/components/` |
| 2 | FIFA application integrating cards, teams, matches | `apps/tp2/src/exercises/ex4/App.jsx` |
| 3 | Product cards, category filter, per-product like, dark mode | `apps/tp3/src/App.jsx`, `ProductCard.jsx` |
| 4 | Destination cards (image, title, description, price, rating) | `apps/tp4/src/App.jsx` |
| 4 | Title search combined with minimum rating | `apps/tp4/src/App.jsx` |
| 4 | Add destination from React-Bootstrap Modal | `apps/tp4/src/App.jsx` |
| 5 | Enriched destinations: id, country, flight duration, airline, best season | `apps/tp5/src/data.js` |
| 5 | Home, About, Contact, Destinations, Details | `apps/tp5/src/App.jsx` |
| 5 | React Router DOM 6.3.0, routes, useParams, useNavigate | `apps/tp5/package.json`, `src/App.jsx` |
| 6 | Redux Toolkit store/slice, add/update/delete games | `apps/tp6/src/redux/` |
| 6 | Provider, useSelector, useDispatch and form/card components | `apps/tp6/src/components/`, `main.jsx`, `App.jsx` |
| 7 | Axios fetch of JSONPlaceholder, useEffect/useState, map/card props | `apps/tp7/src/components/UserList.jsx`, `UserCard.jsx` |
| 7 | Loading, error, name search, fetched count | `apps/tp7/src/components/UserList.jsx` |
| 8 | Express port 5000, router at /api, GET and POST /users | `apps/tp8/server.js`, `routes/user.js` |
| 8 | req.body JSON and Postman tests | `apps/tp8/routes/user.js`, README & tests |
| 8 | EJS open/close page rendered conditionally by /shop | `apps/tp8/views/`, `server.js` |

## Additional deliverables

- MERN: independent API in `apps/mern-server` and React/Redux client in `apps/mern`; MongoDB credentials replaced with env variables; preview fallback is explicitly demo-only.
- Portfolio: `apps/portfolio` includes a gallery linking each mini-project plus Reels.
- Reels: migrated from source. Third large video is served from the upstream video URL, not bundled locally.

## Verification boundaries

CI checks installation, source compilation, backend syntax, endpoint smoke tests, model validation, and built paths. CI cannot prove external network APIs and MongoDB connectivity in a live deployment, actual browser rendering/click interactions, Vercel configuration, or security hardening. Browser QA is still recommended.
