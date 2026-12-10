# Week 2 Node.js & Express API

A small Express application built for the Week 2 API assignment.

## Requirements
- Node.js (18 or newer recommended)
- npm

## Run locally

```bash
npm install
npm start
```

The server uses `process.env.PORT` when it is set, and defaults to port `3000` otherwise. Open http://localhost:3000 in a browser to view the static homepage.

## API routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api` | Responds with `My Week 2 API!` |
| POST | `/user` | Accepts JSON containing `name` and `email`; responds with a greeting |
| GET | `/user/:id` | Responds with `User [id] profile` |

### Test the routes

```bash
curl http://localhost:3000/api
curl http://localhost:3000/user/123
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada","email":"ada@example.com"}'
```

To test the missing-data error:

```bash
curl -i -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada"}'
```

The app also includes request-logging middleware and returns HTTP 400 for missing required fields or malformed JSON.
