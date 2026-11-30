# Roomify System Architecture

## Overview
Roomify is organized into two independent top-level workspaces:
- `frontend/`: Multi-page HTML5 + Bootstrap 5 + Vanilla JS interface with LocalStorage persistence.
- `backend/`: Zero-dependency Node.js HTTP REST API with HMAC-SHA256 tokens and JSON storage.

## Request Flow
1. Browser loads pages from `frontend/`.
2. API consumers call `/api/*` endpoints routed through CORS and Auth middleware.
3. Validated payloads persist to `backend/data/runtime.json`.
