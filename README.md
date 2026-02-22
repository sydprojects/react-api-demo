# React + API Demo (Migration-ready)

## Preview

![UI](screenshots/ui.png)

Small demo showing a clean, modern React + TypeScript UI consuming a simple REST API.

## Why this exists
- Demonstrates ability to ramp quickly into modern web stack (React/TS).
- Shows API integration, validation, error handling, and incremental delivery approach.
- Designed to be easy to extend (DB, auth, tests, CI).

## Architecture
- `web/`: React + TypeScript (Vite)
- `api/`: Node + Express REST API
- Runs via Docker Compose

## Run locally (Docker)
```bash
docker compose up --build

## What this demonstrates

- React + TypeScript UI consuming a REST API
- Validation, loading/error states, and optimistic updates
- Docker Compose workflow for reproducible local dev
- Clean structure suitable as a starting point for migrations (legacy → modern UI)