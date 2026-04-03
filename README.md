# AI-Powered Support Ticket Triage System

Production-oriented MERN monorepo for deterministic support ticket analysis using local NLP rules, MongoDB persistence, Dockerized infrastructure, and a React dashboard.

## Project Structure

```text
backend/
  src/
    analyzers/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    utils/
    __tests__/
  server.js
  Dockerfile
frontend/
  src/
    components/
    hooks/
    pages/
    services/
    types/
  Dockerfile
docker-compose.yml
README.md
```

## Setup Instructions

### Run with Docker

1. Make sure Docker and Docker Compose are available on your machine.
2. From the repository root, run:

```bash
docker-compose up --build
```

3. Open the apps:
   - Frontend: `http://localhost:5173`
   - Backend health check: `http://localhost:5000/health`

### Run Locally Without Docker

1. Install dependencies:

```bash
cd backend && npm install
cd ../frontend && npm install
```

2. Copy environment templates:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Start required services locally:
   - MongoDB on `mongodb://localhost:27017/ticket-triage`

4. Run the apps:

```bash
cd backend && npm install
npm run dev:node
cd ../frontend && npm install
npm run dev
```

## API Endpoints

### `POST /api/tickets/analyze`

Request:

```json
{
  "message": "Users are being charged twice and need a refund ASAP."
}
```

Response:

```json
{
  "_id": "6612c8fd7e5d7436bf4d84e1",
  "message": "Users are being charged twice and need a refund ASAP.",
  "category": "Billing",
  "priority": "P0",
  "keywords": ["refund", "charged", "asap"],
  "urgency": true,
  "confidence": 0.8,
  "createdAt": "2026-04-03T08:00:00.000Z"
}
```

### `GET /api/tickets`

- Returns the latest 50 tickets sorted descending by `createdAt`

## Architecture Explanation

### Backend

- `routes` hold HTTP route declarations.
- `controllers` translate HTTP requests into service calls.
- `services` coordinate persistence and retrieval logic.
- `analyzers` contain deterministic NLP logic and business rules.
- `middleware` centralizes validation, 404 handling, and error responses.
- `config` encapsulates infrastructure setup such as MongoDB connectivity.

### Frontend

- `pages` define screen composition.
- `components` render reusable UI primitives and result displays.
- `hooks` encapsulate data-fetching and mutation flows.
- `services` isolate Axios API access.
- `types` store shared UI mappings such as priority presentation.

## Design Decisions

- Local NLP rules were chosen to satisfy the no-external-AI requirement and keep behavior predictable.
- The backend currently reads latest tickets directly from MongoDB to keep deployment simpler.
- The frontend is built as a static Vite bundle served by Nginx for a production-style container deployment.
- Priority logic separates explicit urgency from issue severity so the system stays easy to tune.

## NLP Logic Summary

- Category classification:
  - Billing: `refund`, `payment`, `charged`
  - Technical: `error`, `bug`, `crash`
  - Account: `login`, `password`, `account`
  - Feature Request: `feature`, `request`, `improve`
  - Other: fallback
- Urgency detection:
  - `urgent`, `asap`, `immediately`, `down`
- Priority logic:
  - `P0`: urgent or service/system down
  - `P1`: high issue
  - `P2`: medium
  - `P3`: low
- Custom business rule:
  - Any message containing `refund` is forced to category `Billing`
  - Any message containing `refund` is forced to at least priority `P1`

## Testing

Run backend unit tests:

```bash
cd backend
npm test
```

Covered logic:

- Category classification
- Priority assignment
- Refund rule enforcement

## Trade-offs

- Rule-based NLP is transparent and maintainable, but less flexible than statistical or embedding-based approaches.
- Direct MongoDB reads simplify deployment, though they give up some read-performance headroom under heavier traffic.
- Confidence scoring is heuristic rather than model-derived, so it should be interpreted comparatively rather than absolutely.

## Limitations

- Authentication and role-based access are intentionally omitted.
- Pagination and filtering are not yet included.
- Observability is limited to application logs and response headers.
- The analyzer does not support stemming, typo correction, or multilingual text.

## Future Improvements

- Add authentication, tenant isolation, and audit logging.
- Expand NLP rules with phrase scoring, stemming, and synonym support.
- Add pagination, search, and category/priority filters.
- Introduce background jobs for analytics and SLA monitoring.
- Add integration tests and contract tests for the API.
