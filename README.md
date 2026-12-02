# ShelfSpot Backend

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Oxlint](https://img.shields.io/badge/Oxlint-5E6AD2?style=for-the-badge)
[![CI](https://github.com/eliagiolli/Shelfspot-backend/actions/workflows/ci.yml/badge.svg)](https://github.com/eliagiolli/Shelfspot-backend/actions/workflows/ci.yml)

Backend service for **ShelfSpot**, built with NestJS, TypeScript, and PostgreSQL. The goal is to establish a clean architecture, strict runtime configuration validation, and reliable unit and end-to-end testing from the start.

## Tech Stack & Setup

- **Framework & Runtime:** NestJS, TypeScript, Node.js (version pinned via `.nvmrc` and `engines` in `package.json`)
- **Database:** PostgreSQL
- **Validation & Security:** `zod` for environment schema validation, `helmet`, restricted `CORS`, and global `ValidationPipe` via `configureApp`
- **Linting & Testing:** `oxlint` (`lint` and `lint:ci`) and `vitest` (`test`, `test:e2e`, `test:cov`)

### Environment Variables

Copy the example file and fill in your local values (never commit real secrets or `.env` files):

```bash
cp .env.example .env
```

Variables validated at startup by `envSchema`:

- `DATABASE_URL` — PostgreSQL connection string
- `DB_SSL` — `'true'` or `'false'` (default: `'false'`)
- `PORT` — HTTP port (default: `3000`)
- `JWT_SECRET` — secret key (minimum 32 characters)
- `JWT_EXPIRES_IN` — token expiration (default: `'4h'`)
- `CORS_ORIGIN` — allowed frontend origin
- `LOAN_DAYS` — default loan duration in days (positive integer, default: `30`)

### Install & Run

```bash
npm install
npm run start:dev
```

## Testing & Linting

```bash
# Lint without auto-fixing (CI-safe)
npm run lint:ci

# Typecheck (if configured)
npm run typecheck

# Unit tests
npm run test

# End-to-end tests
npm run test:e2e
```

## CI/CD

Automated checks run via GitHub Actions in `.github/workflows/ci.yml` on `pull_request` and `push` events targeting `main`:

- **Environment & Node setup:** Checks out the repository, sets up Node.js from `.nvmrc` with `npm` cache enabled, and injects non-secret dummy test environment variables at the job level.
- **Verification pipeline:** Installs exact lockfile dependencies with `npm ci`, then runs `npm run lint:ci`, `npm run build`, and `npm test` (plus `npm run typecheck` if included in the workflow).
- **PR workflow & branch protection:** Pull requests use `.github/pull_request_template.md`, and `main` is protected after the initial merge so changes require a PR and a green CI status check.

## What's Covered So Far (Phase 1 & Phase 2)

- Project setup with Node version pinning (`.nvmrc` and `engines`) and `lint:ci` script.
- Centralized environment validation using `zod` and `ConfigModule`.
- Shared application setup (`configureApp`) applying the `/api/v1` global prefix, `helmet`, `CORS`, and global `ValidationPipe`.
- `HealthModule` exposing `GET /api/v1