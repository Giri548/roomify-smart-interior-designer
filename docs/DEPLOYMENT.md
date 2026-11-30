# Deployment Guide

## Environment Variables
- `PORT` (default `5000`)
- `HOST` (default `127.0.0.1`)
- `ROOMIFY_TOKEN_SECRET` (set a strong 32+ char secret in production)

## Running in Production
```bash
cd backend
NODE_ENV=production node server.js
```
