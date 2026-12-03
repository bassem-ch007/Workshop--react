# TP8 — Express.js and EJS

Standalone Node.js backend mini-project. Run from repository root: `npm run dev -w @workshop/tp8` (port 5000 by default). The public pages are `/` and `/shop`. API routes: `GET /api/users` and `POST /api/users`. POST validates `name`, `email`, `age` and responds with the submitted information. Invalid JSON is handled. EJS views `open.ejs` and `close.ejs` render according to the **server's local hour**, matching the assignment's strict `hour > 8 && hour < 18` condition.

Postman example:

```bash
curl http://localhost:5000/api/users
curl -X POST http://localhost:5000/api/users -H "Content-Type: application/json" -d '{"name":"Ahmed","email":"ahmed@gmail.com","age":22}'
```

Unlike the React frontends, this application is a **Node runtime** and cannot run as a static Vercel subpath without separate serverless conversion or Node hosting.
