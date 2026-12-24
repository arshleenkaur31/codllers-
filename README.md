# Codllers website (frontend + backend)

Turning Scribbles into Solutions.

```
codllers/
  frontend/            the website (plain HTML, CSS and JavaScript, no build step)
    index.html
    css/style.css
    js/main.js
  backend/             Node + Express server
    server.js          API + serves the frontend
    package.json
    .env.example
    data/faq.json      FAQ questions and answers (edit this file to change the FAQ)
```

## Run it locally

You need Node.js 18 or newer.

```bash
cd backend
npm install
npm start
```

Open http://localhost:3000

For development with auto-restart: `npm run dev`.

## What the backend does

| Endpoint | Purpose |
|---|---|
| `GET /api/faq` | Returns the FAQ from `backend/data/faq.json`. The page loads it automatically. |
| `POST /api/newsletter` | Footer newsletter box. Body: `{ "email": "..." }`. Saves to `data/subscribers.json`, ignores duplicates. |
| `POST /api/contact` | "Say hello" form. Body: `{ "name", "email", "message" }`. Saves to `data/messages.json`. |
| `GET /api/admin/subscribers` | Lists subscribers. Needs header `x-admin-key`. |
| `GET /api/admin/messages` | Lists messages. Needs header `x-admin-key`. |
| `GET /api/health` | Health check. |

Writes are validated, limited to 10 per IP per 10 minutes, and stored in simple JSON files.

### Settings (environment variables)

Copy `backend/.env.example` to `backend/.env`, then start with:

```bash
node --env-file=.env server.js
```

- `PORT`: default 3000
- `ADMIN_KEY`: password for the `/api/admin/*` routes. If empty, those routes are disabled.
- `DATA_DIR`: folder where `subscribers.json` and `messages.json` are saved

View your subscribers:

```bash
curl -H "x-admin-key: YOUR_KEY" http://localhost:3000/api/admin/subscribers
```

## Deploying

The server is one Node app that also serves the frontend, so deploy the whole project to any Node host (Render, Railway, Fly.io, a VPS).

- Start command: `npm start`, with the root directory set to `backend`
- Set `ADMIN_KEY`, and set `DATA_DIR` to a persistent disk so sign-ups survive restarts
- **Vercel note:** Vercel runs serverless functions on a read-only disk, so the JSON storage will not work there. To use Vercel, deploy only the `frontend` folder (the page still works, but the newsletter and contact form need a backend elsewhere or a database such as Supabase or MongoDB). That is also why a single HTML file shows a 404 unless it is named `index.html` at the top of the deployed folder.

## Things to fill in

- Social links in the footer (`frontend/index.html`, search `aria-label="X"`)
- Privacy Policy and Terms links (search `Privacy Policy`)
- Real event details (search `class="ticket`)
- Real FAQ answers (`backend/data/faq.json`)
- Partner logos (search `PARTNER LOGO`)
