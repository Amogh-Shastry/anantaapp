# Configuration

All configuration is validated at boot via `@ananta/config` (Zod). The process
fails fast with a readable error if anything required is missing.

## Backend (`apps/api/.env`)

Copy [`apps/api/.env.example`](../apps/api/.env.example) → `apps/api/.env`.

| Variable | Required | Default | Notes |
| --- | --- | --- | --- |
| `DATABASE_URL` | ✅ | — | Postgres with the `vector` extension |
| `REDIS_URL` | ✅ | — | Redis connection string |
| `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` | ✅ | — | ≥16 chars; generate random in prod |
| `ANTHROPIC_API_KEY` | ✅ | — | Claude API key |
| `ANTHROPIC_MODEL` | | `claude-opus-4-8` | |
| `EMBEDDINGS_PROVIDER` | | `mock` | `voyage` / `openai` / `local` / `mock` |
| `EMBEDDINGS_DIM` | | `1024` | Must match the pgvector column |
| `STT_PROVIDER` / `TTS_PROVIDER` | | `mock` | Speech providers |
| `SENTRY_DSN`, `POSTHOG_API_KEY` | | — | Observability |
| `FIREBASE_*` | | — | Push notifications |

> With the `mock` defaults for embeddings and speech, the API runs end-to-end
> with only `DATABASE_URL`, `REDIS_URL`, the JWT secrets, and `ANTHROPIC_API_KEY`.

## Mobile / Web (`apps/mobile/.env`)

Copy [`apps/mobile/.env.example`](../apps/mobile/.env.example). Only **non-secret**
`EXPO_PUBLIC_*` values belong here (they are bundled into the app).

| Variable | Default | Notes |
| --- | --- | --- |
| `EXPO_PUBLIC_API_URL` | `http://localhost:3000` | Backend base URL |
| `EXPO_PUBLIC_USE_MOCKS` | `true` | `false` to use the real API |
| `EXPO_PUBLIC_SENTRY_DSN`, `EXPO_PUBLIC_POSTHOG_KEY` | — | Observability |

## First run

```bash
npm install
npm run build:packages
npm run docker:up                                  # Postgres + Redis
cp apps/api/.env.example apps/api/.env             # fill ANTHROPIC_API_KEY + JWT secrets
npm run prisma:generate --workspace=@ananta/api    # generate the typed client
npm run prisma:migrate --workspace=@ananta/api     # create schema (enables pgvector)
npm run seed --workspace=@ananta/api               # seed authentic verses
npm run api                                         # start backend
npm run mobile                                      # press w (web) / a (android) / i (ios)
```

## Troubleshooting

- **`prisma generate` fails with `EPERM … rename … query_engine-windows.dll.node`** — Windows + OneDrive/antivirus can lock the engine binary mid-rename. Fixes: pause OneDrive sync for the repo folder, move the project outside OneDrive, or run `npx prisma generate --no-engine` to generate just the client types (sufficient for typechecking/CI; the engine is fetched normally on a non-locked filesystem). Linux/CI is unaffected.
- **Mobile logic tests** run under `ts-jest` (node), not the `jest-expo` RN pipeline — see [`apps/mobile/jest.config.js`](../apps/mobile/jest.config.js). Component/render tests should be added under a separate `jest-expo` project.
