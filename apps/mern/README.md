# Northstar — MERN Workshop

Adapted from the professor's MERN-FIGL3 reference: user and product collections, React frontend, React Router DOM, Redux Toolkit, Axios, Express, Mongoose and MongoDB.

## Local WSL setup

Configuration is stored in the two local `.env` files. **Do not pass configuration values as environment-variable overrides in the terminal.** Copy the examples once, then edit those files manually if needed:

```bash
cd ~/projects/Workshop--react
npm install
cp -n apps/mern-server/.env.example apps/mern-server/.env
cp -n apps/mern/.env.example apps/mern/.env
```

The backend `.env.example` includes the Docker commands as comments. Run them in the terminal to prepare MongoDB:

```bash
docker pull mongo:7
docker run -d --name workshop-mongo --restart unless-stopped -p 127.0.0.1:27017:27017 -v workshop-mongo-data:/data/db mongo:7
docker exec workshop-mongo mongosh --quiet --eval 'db.adminCommand({ping:1})'
```

If `workshop-mongo` already exists, use `docker start workshop-mongo` instead of `docker run`.

Start the backend in one terminal:

```bash
npm run dev -w @workshop/mern-server
```

Check `http://localhost:5001/api/mern/health`; it should return `{"status":"ok"}`.

Start the frontend in a second terminal:

```bash
npm run dev -w @workshop/mern
```

Visit `http://localhost:5173/`. The frontend setting stays:

```ini
VITE_API_URL=http://localhost:5001/api/mern
```

The backend uses `PORT=5001`, `MONGODB_URI=mongodb://127.0.0.1:27017/workshop`, and `CORS_ORIGIN=http://localhost:5173`.

## Demo mode versus connected mode

The hosted static frontend defaults to an in-memory demo when `VITE_API_URL` is not configured. In your WSL setup, the local frontend `.env` enables connected mode, where the Express backend persists CRUD changes in MongoDB. Restart Vite after manually changing its `.env` file.

`.env` files are excluded from Git; only safe `.env.example` templates are committed. Never commit MongoDB credentials. This classroom application has no authentication, so do not expose its write API publicly.
