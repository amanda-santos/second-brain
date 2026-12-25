# 8. Testing strategy and CI pipeline

Date: 2025-12-25

## Status

Accepted

## Context

The app needs unit and e2e tests and a full CI. The scaffolding already provides vitest with two projects (`unit`, `nuxt`) and Playwright, and the `nuxt` project already runs in **Vitest Browser Mode** (Playwright/Chromium via `vite-plus/test/browser-playwright`), not happy-dom or jsdom. CI today only runs lint and typecheck.

## Decision

Test scope for v1:

- **Unit (vitest, node):** pure domain logic — next-due-date over Schedule Phases, grouping Log Events into a Day View, FODMAP classification lookup, validation. Highest value, fastest.
- **Component (vitest, Browser Mode):** key components (Bristol selector, meal form, schedule editor). Keep Browser Mode (real Chromium); do not reintroduce jsdom/happy-dom.
- **E2E (Playwright):** only critical end-to-end flows — sign-up/login, create a diary log, view the day. Few and robust.

No 100% coverage target; prioritize domain and critical flows.

CI pipeline:

- On each **PR:** install → lint (oxlint then eslint) → typecheck → unit/component tests → build → e2e, with **Postgres as a service container** for database-touching tests.
- On **merge to `main`:** deploy to Vercel.
- Secrets (Vercel token, production database URL) are provided by the repository owner; the workflow and required-secret list are documented, but secrets are never created by the agent.

## Consequences

- Browser Mode needs Chromium available in CI; the pipeline must install Playwright browsers.
- The Postgres service container must match the production Postgres major version to keep parity (ADR 0001).
- Deploy on merge means `main` must stay green; the full pipeline gates every PR.
