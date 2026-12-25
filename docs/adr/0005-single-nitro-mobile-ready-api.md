# 5. One Nitro backend with a mobile-ready API, no separate backend service

Date: 2025-12-25

## Status

Accepted

## Context

A mobile app may be built in the future. The tempting assumption is "mobile means a separate backend service, with Nitro only as a BFF." We examined whether a separate TypeScript backend is warranted now.

A mobile client needs a stable, versionable HTTP/JSON API. It does not need that API to run in a separate process or deploy. Nitro already serves `/api/*` routes that any client (web, React Native, Expo, native) can consume, and better-auth supports both cookie sessions (web) and bearer tokens (non-browser clients).

The costs that make an app "mobile-ready" — bearer auth, server-side validation and authorization on every route, connection pooling for Postgres under serverless — are identical whether the backend is one service or two. A separate service adds two deploys, cross-service auth/CORS, and duplicated types, paid now for a mobile app that may never ship.

## Decision

Keep a single Nitro backend. Design the `server/` API from the start to be mobile-ready:

1. **Auth:** accept cookie sessions (web) **and** bearer tokens (mobile) via better-auth.
2. **Trust boundary:** every route validates its input and authorizes against the logged-in patient. The resource owner is the session's patient, never a client-supplied id.
3. **Data access:** reach Postgres through a connection pooler (consistent with ADR 0001's managed Postgres), so serverless invocations under load do not exhaust connections.
4. **Domain logic lives in `server/`**, behind HTTP routes — never inside Vue components — so the web and a future mobile client share one contract.

No separate backend service in v1. Extracting `/api/*` into its own service later is a localized, reversible move precisely because the logic already sits behind HTTP.

## Consequences

- Deferred but accommodated without rewrite: per-client rate limiting, explicit API versioning (`/api/v1/`) when the contract changes, and CORS if a web-based mobile client appears.
- The scale ceiling is Postgres connections under serverless, addressed by pooling, not by Nitro.
- Discipline is load-bearing: any business rule that leaks into a component breaks the mobile-ready guarantee, so reviews must guard that boundary.
