# TP6 — Redux Toolkit Game Library

This application fulfills the university assignment with `configureStore`, a `games` slice created using `createSlice`, `addGame`, `deleteGame`, `updateGame` reducers, `Provider`, `useSelector`, `useDispatch`, and reusable `GameList`, `GameCard`, `AddGame`, `EditGame` components.

Extra usability features: title search, genre filtering, confirmation for deletion, collection totals, and responsive design. The application stores changes only in Redux memory and resets on reload; no backend is required by TP6. Game information and prices are sample data. External cover art may be unavailable; the UI includes a fallback.

```bash
npm install
npm run dev -w @workshop/tp6
```

Build from the repository root with `npm run build`.
