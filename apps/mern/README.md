# The Little Olive Book — MERN workshop

A small, illustrated, storybook-style CRUD app about **olive varieties, pruning and grafting**.

The Northstar app was migrated in place. There is now **one version only**: React connects to Express and MongoDB. No demo-mode selector, fake frontend state or authentication.

## Four React routes

| Route | Purpose |
| --- | --- |
| `/` | Illustrated welcome page |
| `/trees` | Photo cards and CRUD for olive varieties |
| `/techniques` | Pruning and grafting stories with steps and one photograph per technique |
| `/about` | Short explanation and learning notes |

The CRUD pages use **one shared collection component**, small add/edit modal forms, and expandable field notes; the global server data is managed by **Redux Toolkit + Axios**.

## MongoDB collections

- `olivetrees` — name, origin, use, harvestSeason, description, careTips, image, imageSource
- `techniques` — title, type (Pruning/Grafting), bestSeason, difficulty, tools, steps, benefits, image, imageSource

Existing `users` and `products` records from Northstar are not removed or changed.

## Start locally with WSL

```bash
cd ~/projects/Workshop--react
git pull origin main
npm install
cp -n apps/mern-server/.env.example apps/mern-server/.env
cp -n apps/mern/.env.example apps/mern/.env
docker start workshop-mongo
```

The existing environment files stay as before:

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

Do not pass extra inline environment variables. The MongoDB creation command is in `apps/mern-server/.env.example` as a comment if you ever need to recreate the container.

### Add the initial book content once

```bash
npm run seed -w @workshop/mern-server
```

This seeds **14 olive varieties** (including Chemlali, Chetoui, Oueslati, Koroneiki, Arbequina, Picual, Hojiblanca, Frantoio, Leccino, Kalamata, Manzanilla, Picholine, Coratina and Nocellara del Belice) and **7 technique stories** (four pruning, three grafting).

The command **only seeds an empty collection** and does not overwrite edited records or reinsert deleted records when the server restarts. Run the seed explicitly; Express does not reseed on startup.

The images are linked from Wikimedia Commons, so the browser needs internet access to load them. Individual cards link to the original file page for photo details, creator and license. Not every photo is a unique cultivar-specific photograph; some are general olive-grove illustrations.

### Start server and frontend

Backend terminal:

```bash
npm run dev -w @workshop/mern-server
```

Frontend terminal:

```bash
npm run dev -w @workshop/mern
```

Open **http://localhost:5173/**.

### Check CRUD

```bash
curl http://localhost:5001/api/mern/health
curl http://localhost:5001/api/mern/trees
curl http://localhost:5001/api/mern/techniques
```

Try editing a Koroneiki card, refresh the page and inspect MongoDB using `docker exec workshop-mongo mongosh workshop`. Changes persist in MongoDB.

### Tests

```bash
npm run test -w @workshop/mern-server
npm run build -w @workshop/mern
```

CI also runs MongoDB integration tests against **workshop_integration_test** only. Do not run test scripts against your real `workshop` database.

### Sources and scope

The factual summaries are introductory, not region-specific growing advice. Consult the local agronomic calendar and experienced growers before pruning or grafting live trees.

Agricultural reading:
- [UC Agriculture and Natural Resources — olive cultivars](https://ucanr.edu/sites/SoCo/files/27184.pdf)
- [RHS — grow olives](https://www.rhs.org.uk/plants/olives/how-to-grow-olives)
- [Texas A&M AgriLife — olive pruning](https://mytexasag.tamu.edu/publications/olives-texas-fruit-and-nut-production/)
- [Mississippi State University Extension — grafting techniques](https://extension.msstate.edu/publications/basic-grafting-techniques)

Photographs: each seeded record contains `imageSource` pointing to a Wikimedia Commons file page with its attribution and license. The photo URLs are public external resources; no binary photos are committed to the repository.

Do not expose the classroom CRUD API publicly without authentication and authorization.
