# Roomify – Smart Interior Designer

A luxury interior design SaaS platform featuring a rich multi-page editorial frontend and a modular Node.js REST API backend, cleanly separated into `frontend/` and `backend/`.

## Repository Structure

```text
roomify-smart-interior-designer/
├── frontend/                 # HTML5, CSS3, Bootstrap 5, Vanilla JS UI & Interactive Studio
│   ├── css/                  # Design system, Studio stage, and Admin Dashboard styles
│   ├── js/                   # Modular page controllers & LocalStorage state manager
│   └── *.html                # 9 responsive pages (Home, Auth, Explore, Rooms, Studio, My Designs, Profile, Admin)
├── backend/                  # Zero-dependency Node.js REST API & JSON persistence store
│   ├── config/               # Environment & domain constants
│   ├── data/                 # Seed dataset & runtime JSON store
│   ├── middleware/           # CORS, JSON body parser, HMAC auth guards
│   ├── routes/               # Modular REST route handlers
│   ├── tests/                # Node test runner integration tests
│   └── utils/                # File storage & payload validation helpers
└── .github/workflows/        # Automated CI checks
```

## Quick Start

### Run Backend API & Frontend Preview
```bash
cd backend
npm start
```
The server starts on `http://127.0.0.1:5000` (serving `/api/*` endpoints and static `frontend/` assets).

### Run Backend Tests
```bash
cd backend
npm test
```
