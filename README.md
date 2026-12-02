# ShelfSpot Backend

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Oxlint](https://img.shields.io/badge/Oxlint-5E6AD2?style=for-the-badge)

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

# Unit tests
npm run test

# End-to-end tests
npm run test:e2e
```

## What's Covered So Far (Phase 1)

- Project setup with Node version pinning (`.nvmrc` and `engines`) and `lint:ci` script.
- Centralized environment validation using `zod` and `ConfigModule`.
- Shared application setup (`configureApp`) applying the `/api/v1` global prefix, `helmet`, `CORS`, and global `ValidationPipe`.
- `HealthModule` exposing `GET /api/v1/health` returning `{ status: 'ok' }`.
- Unit tests for `envSchema` and `HealthController`, plus E2E tests verifying `/api/v1/health` (`200`) and unprefixed `/health` (`404`).

## Deferred to v2 / Later Phases

- **Dedicated health-check library (`@nestjs/terminus`):** Kept minimal in Phase 1 with a direct controller check; can be introduced later if readiness probes for external services or disk are needed.
- **Database / external probes in `/health`:** Excluded from the initial health check to keep startup and liveness checks lightweight until data-layer checks add clear value.
- **Additional domain & operational modules:** Scoped out of Phase 1 so core setup, configuration, and baseline test coverage stay focused and easy to review.

## License

This project is private / unlicensed unless specified otherwise.