# Roomify Backend API

Zero-dependency Node.js HTTP REST API for **Roomify – Smart Interior Designer**.

## Endpoints
- `GET /api/health` — Service health check
- `POST /api/auth/login` & `POST /api/auth/register` — Token-authenticated sessions
- `GET /api/auth/me` — Active authenticated profile
- `GET|POST|PUT|DELETE /api/rooms` — Room category management
- `GET|POST|PUT|DELETE /api/designs` — Curated interior design collections
- `GET|POST|PUT|DELETE /api/saved-designs` — User customized room designs
- `GET|POST|PUT|DELETE /api/furniture` — Furniture catalog management
- `GET|POST|PATCH|DELETE /api/enquiries` — Customer consultation enquiries
- `GET /api/admin/stats` — Aggregated platform KPIs and style distribution
