# Northstar — MERN Workshop

Adapted from the professor's MERN-FIGL3 reference: user and product collections, React frontend, React Router DOM, Redux Toolkit, Axios, Express, Mongoose and MongoDB.

Frontend: `npm run dev -w @workshop/mern`. Backend: `npm run dev -w @workshop/mern-server`. Create a backend `.env` using `apps/mern-server/.env.example` and set `MONGODB_URI`. For connected frontend operation, set `VITE_API_URL=http://localhost:5001/api/mern` in `apps/mern/.env`.

The hosted static frontend defaults to a clearly labeled **in-memory demo mode** if `VITE_API_URL` is not configured. It supports users and products CRUD but does **not** persist changes in this mode. Real persistence requires the separate Express + MongoDB backend; the backend is not part of the Vercel static output.

Never commit MongoDB credentials. The professor's hardcoded URI was not copied.
