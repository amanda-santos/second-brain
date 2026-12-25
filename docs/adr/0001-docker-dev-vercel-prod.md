# 1. Docker for local/CI, Vercel + managed Postgres for production

Date: 2025-12-25

## Status

Accepted

## Context

The app needs Postgres and was requested to use Docker and deploy to Vercel. Vercel runs Nuxt/Nitro as serverless functions (the `vercel` preset), which is not a long-running container. Docker is natural for a long-running Node server plus a local Postgres. These two pull in different directions, so we have to decide what Docker is _for_ and what production actually runs.

## Decision

- **Local development and CI:** Docker Compose runs the app and a Postgres instance, giving every developer and the CI the same database. This is the environment-parity story.
- **Production:** deploy to Vercel using the Nitro `vercel` preset (serverless). Production Postgres is a managed service (Neon / Supabase / Vercel Postgres), connected over a pooled connection suitable for serverless.
- We do **not** deploy the Docker image itself to production.

## Consequences

- Drizzle must target Postgres and the client must be serverless-friendly (connection pooling) in production.
- A long-lived server feature (e.g. cron-based reminder delivery, deferred to v1.1) cannot rely on a persistent container on Vercel; it will need a serverless-compatible mechanism (Vercel Cron, scheduled function, or external scheduler). Noted as a v1.1 constraint.
- Local and production runtimes differ (container vs serverless), so we must test the Vercel build path in CI, not just the Docker path.
