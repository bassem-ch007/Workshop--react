# The Little Olive Book — Express/Mongoose API

Two CRUD endpoints (the generic router is shared):

| Endpoint | Model | MongoDB collection |
| --- | --- | --- |
| `/api/mern/trees` | `OliveTree` | `olivetrees` |
| `/api/mern/techniques` | `Technique` | `techniques` |

Each endpoint supports `GET /`, `GET /:id`, `POST /`, `PUT /:id`, and `DELETE /:id`. Health check: `GET /api/mern/health`.

Copy `apps/mern-server/.env.example` to `.env`. The example contains the Docker MongoDB command as a comment, plus:

```ini
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/workshop
CORS_ORIGIN=http://localhost:5173
```

Run from the repository root:

```bash
docker start workshop-mongo
npm run dev -w @workshop/mern-server
```

Check using `curl http://localhost:5001/api/mern/health`.

The previous users/products MongoDB records remain untouched. The application does not need them and does not serve the old endpoints. No authentication is included; keep the API local.
