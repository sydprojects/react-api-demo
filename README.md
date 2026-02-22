# React + API Demo (Migration-ready)

## Preview

![UI](screenshots/ui.png)

Small demo showing a clean, modern React + TypeScript UI consuming a simple REST API.

## Why this exists

- Demonstrates ability to ramp quickly into a modern web stack (React/TypeScript).
- Shows API integration, validation, error handling, and optimistic updates.
- Uses Docker Compose for reproducible local development.

## Architecture

- `web/`: React + TypeScript (Vite)
- `api/`: Node + Express REST API
- Runs via Docker Compose

## Run locally (Docker)

```bash
docker compose up --build