# 2. Structure the app as Nuxt Layers, one per domain

Date: 2025-12-25

## Status

Accepted

## Context

The app spans several distinct areas: authentication, the patient diary, FODMAP education, and public marketing. We want clear ownership boundaries, so each area's pages, components, and server routes live together, and so the model stays navigable as it grows.

## Decision

Structure the app as Nuxt Layers, one layer per domain:

- **`base`** — theme/UI config, i18n configuration, shared components, the standing disclaimer, database/ORM wiring. Every other layer extends this.
- **`auth`** — better-auth setup, session, sign-in/sign-up.
- **`diary`** — Diary Entries: symptoms, meals, Stool Records, medication intakes, and data export.
- **`fodmap`** — the educational FODMAP reference.
- **`marketing`** — the public landing page.

Each layer owns its own pages, components, and server routes.

## Consequences

- The database connection and ORM schema live in `base` so every layer shares one source of truth; domain layers import from it.
- Cross-layer dependencies flow one way (domain layers extend `base`); `base` depends on no domain layer.
- Marketing is isolated from authenticated surfaces, keeping the prerendered landing page free of auth/database coupling.
- More layers means more config files and more wiring up front, accepted in exchange for clear boundaries.
