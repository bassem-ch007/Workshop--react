# TP1 — Introduction to React

All four exercises from the FIGL3 assignment are accessible in one Vite/React application via the navigation above each view.

- `?ex=1`: My Student Space — basic React component with JSX and CSS.
- `?ex=2`: Student Space — reusable `Header`, `StudentInfo`, `Footer`.
- `?ex=3`: Tasty Moments — original migrated implementation of React-Bootstrap recipes, cards, navbar, carousel and footer, preserved in `src/TastyMoments.jsx`.
- `?ex=4`: React Mini Store — React-Bootstrap navbar, three-slide carousel, four product cards, working in-memory Add to Cart and footer.

The store is a demonstration only; it has no payments or backend. The image URLs are remote and require connectivity.

## Local development

From monorepo root:

```bash
npm install
npm run dev -w @workshop/tp1
```

For a production build: `npm run build` from root, generating `dist/tp1`.
