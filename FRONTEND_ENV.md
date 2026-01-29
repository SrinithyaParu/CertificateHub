Frontend environment

To point the frontend at a deployed backend, set `REACT_APP_API_URL` in your environment before building or running the app.

Example `.env` (project root):

```
REACT_APP_API_URL=http://localhost:5000/api
```

Notes:
- Include `/api` in the URL if your backend exposes endpoints under that path.
- For deployment providers (Netlify, Vercel, Render), add `REACT_APP_API_URL` as an environment variable in the project settings.
- After changing `.env`, restart the dev server (`npm start`) or rebuild the production bundle (`npm run build`).
