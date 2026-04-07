# Aurene — AI Chat Companion

## Overview

Aurene is a warm, mobile-first AI messaging web app. It feels like texting a caring, emotionally supportive presence — inspired by WhatsApp/iMessage chat UI. The AI responds with short, natural messages in a gentle, maternal tone.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/aurene) — mobile-first chat UI
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **AI**: OpenAI gpt-5.2 via Replit AI Integrations (no user API key needed)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)

## Artifacts

- **aurene** (react-vite) — Chat UI at `/`
- **api-server** (api) — Backend at `/api`

## Key Features

- Full-screen chat interface (WhatsApp/Instagram DMs style)
- SSE streaming responses from OpenAI
- Aurene's system prompt enforces warm, maternal tone (short 1-3 line responses, emotional validation first)
- Mood-aware responses (detects sad/stressed/lonely context)
- Typing animation (3 bouncing dots)
- Presence messages: random check-ins after 30-120s of inactivity
- Message bubbles: Aurene left (beige), user right (rose)
- Auto-scrolling messages
- Gentle boundary system (no romance/sexual content)

## Database Tables

- `conversations` — chat sessions
- `messages` — individual messages (role: user/assistant)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## System Prompt

Located at: `artifacts/api-server/src/routes/openai/systemPrompt.ts`
This is the heart of Aurene's personality — enforces warm tone, short responses, no lectures, no romance, ethical boundaries.

## GitHub Integration Note

The Replit GitHub OAuth connector (connector:ccfg_github_01K4B9XD3VRVD2F99YM91YTCAF) was attempted but the user's OAuth flow did not complete. To push to GitHub, use a Personal Access Token (repo scope) stored as the `GITHUB_TOKEN` secret, then run `git push` via shell.

## AI Integration

Uses Replit AI Integrations for OpenAI access — no API key needed, billed to Replit credits.
Env vars: `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY`
