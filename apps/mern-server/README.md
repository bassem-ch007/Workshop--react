# MERN API server

Express + Mongoose CRUD API under `/api/mern/users` and `/api/mern/products`, plus `/api/mern/health`.

## WSL configuration

Keep settings in `apps/mern-server/.env` (not in terminal environment-variable overrides).

```bash
cp -n apps/mern-server/.env.example apps/mern-server/.env
```

The `.env.example` file includes a one-line Docker command as a comment to create `workshop-mongo` with the persistent `workshop-mongo-data` volume. Run that command in WSL, **not** inside the `.env` file.

```ini
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/workshop
CORS_ORIGIN=http://localhost:5173
```

```bash
npm run dev -w @workshop/mern-server
curl http://localhost:5001/api/mern/health
```

This is a classroom CRUD demonstration without authentication. Do not expose its write endpoints publicly.
