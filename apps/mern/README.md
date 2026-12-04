# The Little Olive Book

A nature-inspired olive guide with full CRUD editing, illustrated layouts and photographs. The application runs on React, Redux Toolkit, Axios, Express, Mongoose and MongoDB. It has one data source: MongoDB.

## Navigation

The four top-level pages are:

| Path | Page |
| --- | --- |
| `/` | Home |
| `/trees` | Olive varieties |
| `/pruning` | Pruning guides |
| `/grafting` | Grafting guides |

Every olive variety has a detail page at `/trees/:id`, showing a **tree photograph and an olive fruit photograph**, plus cultivation notes. Every technique has a detail page at `/techniques/:id`, showing **one photograph** and the full numbered story. Details no longer expand inside collection cards.

Both varieties and techniques support create/edit/delete operations. Editing uses a modal, and data is stored in MongoDB.

## Database

- `olivetrees`: name, origin, use, harvestSeason, description, careTips, image, fruitImage, imageSource, fruitImageSource
- `techniques`: title, type (Pruning or Grafting), bestSeason, difficulty, tools, steps, benefits, image, imageSource

Records from the previous Northstar user/product collections have not been removed.

## Run in WSL

```bash
cd ~/projects/Workshop--react
git pull origin main
npm install
docker start workshop-mongo
```

Keep these settings in the local environment files; no inline overrides are needed.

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

If these files do not exist, create them from the templates:

```bash
cp -n apps/mern-server/.env.example apps/mern-server/.env
cp -n apps/mern/.env.example apps/mern/.env
```

### Seed and upgrade existing content

If the collections are empty, insert the original 14 olive varieties and 7 technique guides:

```bash
npm run seed -w @workshop/mern-server
```

If you **already seeded MongoDB in the previous version**, run this command **once** to update known records' photos and fix technique line breaks:

```bash
npm run refresh-content -w @workshop/mern-server
```

The refresh command targets existing entries with the starter varieties' names and techniques' titles. It updates their image/credit URLs and converts literal `\\n` to actual newlines, but does not delete records or replace edited descriptions. For matched starter entries, any manually customized image URLs will be replaced, so skip the command if you want to keep your own photos.

The starter library now assigns **35 distinct photo URLs**: one tree and one fruit photo for each of 14 varieties, plus one photo for each of 7 techniques. Images are linked from Wikimedia Commons and retain source-credit links. Some are representative olive trees/fruits rather than confirmed photographs of the exact cultivar. If an external image is unavailable, the UI falls back to an illustration.

If you already ran the seed, run `npm run refresh-content -w @workshop/mern-server` again after pulling. It updates starter photos without deleting the MongoDB records; photos you manually customized on matching starter entries will be replaced.

### Start the application

In one terminal:

```bash
npm run dev -w @workshop/mern-server
```

In a second terminal:

```bash
npm run dev -w @workshop/mern
```

Visit http://localhost:5173.

Check data:

```bash
curl http://localhost:5001/api/mern/health
curl http://localhost:5001/api/mern/trees
curl http://localhost:5001/api/mern/techniques
```

### Test and build

```bash
npm run test -w @workshop/mern-server
npm run build -w @workshop/mern
```

The CI integration test uses a disposable `workshop_integration_test` database. It should never be run against the real `workshop` database.

This local classroom API has no authentication, so don't expose its write endpoints to the public Internet without appropriate access controls.
