# The Little Olive Book

An illustrated educational MERN CRUD application about olive tree varieties, pruning and grafting.

The project **replaces the previous Northstar frontend** in the same `apps/mern` folder. Its architecture and complexity are intentionally simple: React Router (4 routes), Redux Toolkit, Axios, Express, Mongoose and MongoDB.

## Four pages

- `/` — home and chapter introduction
- `/trees` — olive varieties: create, read, update and delete
- `/techniques` — pruning and grafting techniques: create, read, update and delete
- `/about` — a short educational guide

Add/edit happens in a modal; read more uses expandable cards. The cheerful illustration style uses CSS and emoji, with an optional image URL for each entry. No image upload service or authentication is needed.

## MongoDB collections

- `olivetrees`: name, origin, use, harvestSeason, description, careTips, image
- `techniques`: title, type, bestSeason, difficulty, tools, steps, benefits, image

The previous `users` and `products` collections are **not deleted or changed**. New data uses different collections; nothing is copied automatically from the old records.

## Run in WSL

```bash
cd ~/projects/Workshop--react
git pull origin main
npm install
cp -n apps/mern-server/.env.example apps/mern-server/.env
cp -n apps/mern/.env.example apps/mern/.env
```

The existing MongoDB container can be reused:

```bash
docker start workshop-mongo
docker exec workshop-mongo mongosh --quiet --eval 'db.adminCommand({ping:1})'
```

If the container doesn't exist yet, the Docker creation command is documented as a comment in `apps/mern-server/.env.example`.

Backend terminal:

```bash
npm run dev -w @workshop/mern-server
curl http://localhost:5001/api/mern/health
```

Frontend terminal:

```bash
npm run dev -w @workshop/mern
```

Open `http://localhost:5173/`.

### Environment files

`apps/mern-server/.env`:

```ini
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/workshop
CORS_ORIGIN=http://localhost:5173
```

`apps/mern/.env`:

```ini
VITE_API_URL=http://localhost:5001/api/mern
```

Keep the values in these files; edit them manually if needed. Don't pass inline environment overrides.

### Connected versus demo mode

With the frontend URL configured, the app starts in **Connected to MongoDB** mode. Refreshing reloads persistent entries from the backend. Use the button at the bottom to try the temporary sample book. Without an API URL, the static preview runs in demo mode automatically; changes disappear after refresh.

### Verify the API

```bash
curl http://localhost:5001/api/mern/trees
curl http://localhost:5001/api/mern/techniques
```

Run model tests with `npm run test -w @workshop/mern-server`. The integration tests use a disposable `workshop_integration_test` MongoDB database and **delete that test database**, never the `workshop` database. This classroom project has no authentication: do not expose its write endpoints publicly.
