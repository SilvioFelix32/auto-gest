# AutoGest API

NestJS REST backend for personal vehicle mileage, maintenance, fuel and expenses.

## Requirements

- Node.js 22+
- PostgreSQL 16+ (local Docker Compose or another instance)

## Environment

Copy `.env.example` to `.env` and adjust values.

| Variable | Purpose |
|---|---|
| `PORT` | HTTP listen port (default 3000) |
| `NODE_ENV` | `development`, `test`, or `production` |
| `DATABASE_URL` | PostgreSQL URL; append `?connection_limit=5` on Aiven free tier |
| `CORS_ORIGINS` | Comma-separated browser origins allowed to call the API |

## Database roles

Migrations and the running API should not share the same database superuser in production.

| Role | Used by | Permissions |
|---|---|---|
| Schema owner (migration role) | `prisma migrate deploy` in CI/CD | `CREATE` / `ALTER` on schema objects; runs versioned migrations |
| Application role (`autogest_app`) | NestJS process | `SELECT`, `INSERT`, `UPDATE`, `DELETE` on application tables only; no `DDL` |

Local Docker Compose uses a single `autogest` user for convenience. Production separates an owner account (migrations) from the limited application login referenced in `DATABASE_URL` for the API.

## Authentication

Public routes live under `/auth`. Send `Authorization: Bearer <accessToken>` to protected routes.

Refresh and logout require the `HttpOnly` refresh cookie and the header `X-Autogest-Client: web` (CSRF mitigation when `SameSite=None` in production).

## Prisma

Versions are pinned to `prisma@7.10.1` and `@prisma/client@7.10.1`. Use the project-local CLI:

```bash
npm run prisma:generate
./node_modules/.bin/prisma migrate deploy
npm run prisma:seed
```

`prisma db seed` loads `DATABASE_URL` via `prisma7.config.ts` (`import "dotenv/config"`). The seed is for local and development data only; it exits with an error when `NODE_ENV=production`.

System rows seeded: expense categories `fuel` and `maintenance`, plus catalog maintenance type names without km/month intervals.

## Scripts

```bash
npm install
npm run build
npm test
npm run lint
npm run start:dev
```

Integration tests for migrations and seed (`prisma/prisma-migration.repository.spec.ts`) run only when `RUN_PRISMA_INTEGRATION=1` and `DATABASE_URL` point to a reachable PostgreSQL instance.

## Docker

From the repository root:

```bash
docker compose up --build
```

The API listens on port 3000. PostgreSQL is reachable only on the Compose network unless you publish the port yourself.