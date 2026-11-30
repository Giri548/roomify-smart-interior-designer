# Roomify REST API Reference

- `GET /api/health` — Returns service uptime timestamp and status.
- `POST /api/auth/login` — Authenticates demo or registered users and returns a signed Bearer token.
- `POST /api/auth/register` — Registers a new user account.
- `GET /api/auth/me` — Returns current user profile for a valid Bearer token.
- `GET|POST|DELETE /api/rooms` — Room category catalog CRUD.
- `GET|POST /api/designs` — Searchable curated interior collections.
- `GET|POST|DELETE /api/saved-designs` — User customized room designs.
- `GET|POST|DELETE /api/furniture` — Furniture catalog management.
- `GET|POST|PATCH /api/enquiries` — Customer consultation enquiries.
- `GET /api/admin/stats` — Aggregated platform analytics.
