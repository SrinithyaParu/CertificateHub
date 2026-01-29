# Certificate Hub Backend (demo)

This is a minimal Express backend provided as a local/dev backend for the Certificate Hub frontend.

Features
- POST `/api/auth/login` - accepts `{ username, password }`, returns `{ token, role, user }` for two demo users:
  - `admin` / `adminpass` (role `ADMIN`)
  - `user` / `userpass` (role `USER`)
- GET `/api/health` - health check

Run locally

1. Copy `.env.example` to `.env` and edit values if needed.
2. Install dependencies and start:

```bash
cd backend
npm install
npm start
```

The server will listen on `http://localhost:5000` by default.

Deploying to the internet

You can deploy this backend to a cloud provider that supports Node apps (Railway, Render, Heroku, Fly.io, AWS Elastic Beanstalk, etc.). Two simple options:

- Deploy from GitHub: push the repo to GitHub and connect the repo in Render/Railway. Set env var `JWT_SECRET`.
- Deploy with Docker: build the image from the provided `Dockerfile` and push to a container registry, then run on your platform.

Security note

This demo uses in-memory users and is not production-ready. Replace the user store with a persistent DB and secure the `JWT_SECRET` in a secrets manager before deploying.
