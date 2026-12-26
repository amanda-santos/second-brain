# Nuxt Starter Template

[![Nuxt UI](https://img.shields.io/badge/Made%20with-Nuxt%20UI-00DC82?logo=nuxt&labelColor=020420)](https://ui.nuxt.com)

Use this template to get started with [Nuxt UI](https://ui.nuxt.com) quickly.

- [Live demo](https://starter-template.nuxt.dev/)
- [Documentation](https://ui.nuxt.com/docs/getting-started/installation/nuxt)

<a href="https://starter-template.nuxt.dev/" target="_blank">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://ui.nuxt.com/assets/templates/nuxt/starter-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://ui.nuxt.com/assets/templates/nuxt/starter-light.png">
    <img alt="Nuxt Starter Template" src="https://ui.nuxt.com/assets/templates/nuxt/starter-light.png" width="830" height="466">
  </picture>
</a>

> The starter template for Vue is on https://github.com/nuxt-ui-templates/starter-vue.

## Quick Start

```bash [Terminal]
npm create nuxt@latest -- -t ui
```

## Deploy your own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-name=starter&repository-url=https%3A%2F%2Fgithub.com%2Fnuxt-ui-templates%2Fstarter&demo-image=https%3A%2F%2Fui.nuxt.com%2Fassets%2Ftemplates%2Fnuxt%2Fstarter-dark.png&demo-url=https%3A%2F%2Fstarter-template.nuxt.dev%2F&demo-title=Nuxt%20Starter%20Template&demo-description=A%20minimal%20template%20to%20get%20started%20with%20Nuxt%20UI.)

## Docker

Runs the dev server and PostgreSQL 18, applying migrations on start:

```bash
docker compose up --build
```

The app is on `http://localhost:3000` and the database on port 5432; override them with `APP_PORT` and `DB_PORT`. After changing dependencies, add `--renew-anon-volumes` so the container picks up the new `node_modules`.

To run the app outside Docker, start only the database with `docker compose up -d db`.

## Setup

Use Node 24 (pinned in `.node-version`).

Make sure to install the dependencies:

```bash
pnpm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

## Database

PostgreSQL 18 with Drizzle ORM. Copy `.env.example` to `.env` and set `DATABASE_URL`. In production, `DATABASE_URL` is the pooled connection and `DATABASE_URL_UNPOOLED` the direct one, used by migrations.

```bash
pnpm db:generate  # create a migration from schema changes
pnpm db:migrate   # apply pending migrations
```

The schema and migrations live in `layers/base/server/database`.

## Production

Vercel's Git integration deploys a preview for each pull request and production on merge to `main`. The build runs `vercel-build`, which applies pending migrations before building.

The database is Neon Postgres, connected through the Neon-Managed Vercel integration. Each preview gets its own database branch.

### Environment variables

Neon sets these in Vercel. GitHub Actions needs no secrets.

| Variable                | Use                                  |
| ----------------------- | ------------------------------------ |
| `DATABASE_URL`          | Pooled connection used by the app    |
| `DATABASE_URL_UNPOOLED` | Direct connection used by migrations |

Set these two yourself in Vercel, for Production and Preview:

| Variable             | Use                                                   |
| -------------------- | ----------------------------------------------------- |
| `BETTER_AUTH_SECRET` | Signs sessions and tokens (`openssl rand -base64 32`) |
| `RESEND_API_KEY`     | Sends the verification and password reset emails      |

Emails come from `onboarding@resend.dev`, which only delivers to the address of the Resend account. To email anyone else, verify a domain in Resend and set `EMAIL_FROM`.

Each address gets at most one email per minute and five per day of each kind (verification, password reset). Extra requests are dropped without changing the response.

Locally, without `RESEND_API_KEY`, the email links are printed to the server console.

Build the application for production:

```bash
pnpm build
```

Locally preview production build:

```bash
pnpm preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Renovate integration

Install [Renovate GitHub app](https://github.com/apps/renovate/installations/select_target) on your repository and you are good to go.
