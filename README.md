# Zaka AI — Telegram AI Bot

Arabic-first Telegram AI assistant built with TypeScript, grammY, OpenAI, PostgreSQL and Prisma.

> This is an independent implementation inspired by the public Telegram bot experience. It does not copy the referenced bot's private code, prompts, data, branding assets, or proprietary features.

## Requirements

- Node.js 22+
- npm
- Docker Desktop (or a PostgreSQL 16 instance)
- A Telegram bot token from [@BotFather](https://t.me/BotFather)
- An OpenAI API key

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env
   ```

3. Add `TELEGRAM_BOT_TOKEN` and `OPENAI_API_KEY` to `.env`. Keep this file private and never commit it.

4. Start PostgreSQL:

   ```bash
   docker compose up -d db
   ```

5. Generate Prisma Client and apply the initial migration:

   ```bash
   npm run db:generate
   npm run db:deploy
   ```

6. Start the bot:

   ```bash
   npm run dev
   ```

7. Open your bot in Telegram and send `/start`.

## Commands

- `/start` — register and welcome the user
- `/help` — show help
- `/new` — clear stored conversation history

Normal text messages are sent to the configured AI model. Recent conversation turns are loaded from PostgreSQL to provide context.

## Tests and checks

```bash
npm test
npm run typecheck
npm run build
```

The included tests cover rate-limit behavior. For a production release, also add integration tests with mocked Telegram and AI provider clients, load tests, and an end-to-end staging test.

## Docker

The included `compose.yaml` starts PostgreSQL. The `Dockerfile` builds the Node service. Set production environment variables through your hosting provider or secret manager; do not bake `.env` into the image.

## Deployment notes

- Use one polling replica only. For horizontal scaling, switch to Telegram webhooks and use a shared Redis rate limiter.
- Configure TLS and a platform health check against `/health`.
- Use managed PostgreSQL with automated backups, encryption at rest, restricted network access, and tested restore procedures.
- Set usage budgets and provider-side limits for the AI API.
- Add a privacy notice and a user data deletion command before public launch.
- Monitor provider errors, latency, token usage, database health, and Telegram delivery failures.
- Review Telegram and AI provider terms before commercial use.

## Security checklist

- Never expose bot or AI keys in source code, logs, screenshots, or client apps.
- Rotate any key that has been accidentally shared.
- Restrict database credentials and use TLS for managed services.
- Apply per-user and global rate limits. The included limiter is in-memory and intended for a single bot process.
- Add Redis-backed limits, abuse monitoring, admin controls, data retention rules, and `/delete_me` before scaling.
- Validate file uploads and external URLs before adding media-processing features.

## Project structure

```text
src/
  bot.ts                 Telegram commands and message handlers
  config.ts              Environment validation
  db.ts                  Prisma client
  index.ts               Startup and graceful shutdown
  logger.ts              Structured logging
  server.ts              Health endpoints
  services/
    ai.ts                OpenAI Responses API integration
    history.ts           User and message persistence
    rate-limit.ts        Per-user in-memory rate limiter
    rate-limit.test.ts   Unit tests
prisma/
  schema.prisma          PostgreSQL data model
```

## Current scope

Included: text chat, Arabic-first system prompt, conversation history, `/start`, `/help`, `/new`, inline buttons, input size checks, per-user request limiting, structured logs, health endpoints, Docker database setup, and unit tests.

Not included yet: image generation, voice transcription, subscriptions/payments, admin dashboard, referral tracking, Telegram Mini App, Redis, webhook deployment, and multi-provider routing. These should be implemented as separately tested modules based on the product requirements.
