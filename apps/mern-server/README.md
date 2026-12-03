# MERN API server

Express + Mongoose CRUD API under `/api/mern/users` and `/api/mern/products`, plus `/api/mern/health`. Requires MongoDB. Copy `.env.example` to `.env`, set `MONGODB_URI` and `CORS_ORIGIN`, then run `npm run dev -w @workshop/mern-server` (defaults to port 5001). All model fields reflect the professor's reference repository; the hardcoded credentials in the professor's source were *not* carried over.

This is a classroom CRUD demonstration without authentication. Do not expose its write endpoints on a public internet server before adding authentication, authorization and rate limiting.
