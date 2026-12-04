# The Little Olive Book — Express API

Single MongoDB-backed API. No demo backend or separate fake mode.

| Route | Model | Collection |
| --- | --- | --- |
| `/api/mern/trees` | `OliveTree` | `olivetrees` |
| `/api/mern/techniques` | `Technique` | `techniques` |
| `/api/mern/health` | MongoDB connection status | — |

Each CRUD endpoint supports `GET /`, `GET /:id`, `POST /`, `PUT /:id` and `DELETE /:id`.

## Setup

```bash
cd ~/projects/Workshop--react
cp -n apps/mern-server/.env.example apps/mern-server/.env
docker start workshop-mongo
npm run seed -w @workshop/mern-server
npm run dev -w @workshop/mern-server
```

The Docker creation command is documented inside `.env.example`. Keep all runtime configuration in `.env`:

```ini
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/workshop
CORS_ORIGIN=http://localhost:5173
```

The **seed** command inserts 14 olive varieties and 7 techniques when their respective collections are empty. It is safe to run again against an existing nonempty collection: it skips it. It does not drop any collection or modify the old `users` and `products` data.

The seed photographs link to Wikimedia Commons; `imageSource` identifies the original file and its photo/license information. Some images represent olive trees generally, not the exact cultivar.

## Checks

```bash
curl http://localhost:5001/api/mern/health
curl http://localhost:5001/api/mern/trees
curl http://localhost:5001/api/mern/techniques
npm run test -w @workshop/mern-server
```

The optional MongoDB integration tests require a separate disposable `workshop_integration_test` URI. They must never run against `workshop`. This API is for local learning and has no authentication.
