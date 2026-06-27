# Ananta — _Ancient Wisdom. Modern Guidance._

> An AI-powered, multilingual spiritual wellness companion inspired by Sanatana Dharma and
> grounded in authentic scripture.

Ananta is a calm, compassionate AI guide that helps people find clarity, peace, and practical
wisdom. It listens, reflects, and responds with empathy — always grounded in real scripture,
never fabricated.

> **Core principle:** Ananta is an _AI spiritual guide_ inspired by Sanatana Dharma. It **never**
> claims to be Lord Vishnu, Lord Krishna, or any deity. Every scriptural quotation is retrieved
> from indexed, authentic sources — never invented.

---

## Monorepo layout

```
ananta/
├── apps/
│   ├── mobile/          # Expo (React Native) — runs on iOS, Android, and Web
│   └── api/             # NestJS backend (REST + AI pipeline)
├── packages/
│   ├── types/           # Shared domain types & Zod schemas (end-to-end type safety)
│   ├── i18n/            # 11-language localization scaffolding
│   └── config/          # Shared, validated environment configuration
├── infra/
│   ├── docker-compose.yml   # Postgres (pgvector) + Redis
│   └── ...
├── .github/workflows/   # CI/CD pipelines
└── docs/                # Architecture & design notes
```

## Tech stack

| Layer        | Technology |
| ------------ | ---------- |
| Mobile / Web | React Native (Expo), TypeScript, NativeWind, React Navigation, React Query, React Hook Form, Zod, Reanimated, React Native Skia |
| Backend      | NestJS, PostgreSQL, Prisma, pgvector, Redis, JWT |
| AI           | Anthropic Claude (LLM), RAG over indexed scripture, safety layer |
| Platform     | Docker, GitHub Actions, Sentry, PostHog, Firebase Push Notifications |

## Architecture principles

- **Clean Architecture** — domain ⟶ application ⟶ infrastructure ⟶ presentation layers.
- **Repository Pattern** — data access hidden behind interfaces.
- **Dependency Injection** — NestJS providers on the backend; a lightweight DI container on mobile.
- **Feature-based modules** — each feature is self-contained.
- **100% TypeScript**, strict typing, shared types across app & API.

## Getting started

```bash
# 1. Install dependencies (npm workspaces)
npm install

# 2. Build shared packages
npm run build:packages

# 3. Start infrastructure (Postgres + Redis)
npm run docker:up

# 4. Run the backend
npm run api

# 5. Run the app (press w for web, a for Android, i for iOS)
npm run mobile
```

Copy `.env.example` files to `.env` in `apps/api` and `apps/mobile` and fill in secrets
(see [`docs/CONFIGURATION.md`](docs/CONFIGURATION.md)).

## The AI pipeline

```
Speech-to-Text → Language Detection → Emotion Detection → Intent Detection
   → Conversation Memory → Scripture Retrieval (RAG) → LLM → Safety Layer
   → Text Response → Text-to-Speech
```

See [`docs/AI_PIPELINE.md`](docs/AI_PIPELINE.md) and
[`apps/api/src/modules/ai`](apps/api/src/modules/ai).

## Supported languages

English · Hindi · Kannada · Tamil · Telugu · Malayalam · Gujarati · Marathi · Punjabi · Bengali · Urdu

Ananta always replies in the language the user spoke.

## Safety

Ananta detects crisis signals (suicidal ideation, self-harm, violence, medical emergencies) and
responds with compassion, encouraging immediate professional/emergency help. See
[`apps/api/src/modules/ai/safety`](apps/api/src/modules/ai/safety).

## Privacy

- Sensitive journal entries are **end-to-end encrypted**.
- Astrological data is computed and stored securely but **never displayed by default** — it only
  personalizes guidance.
- GDPR-ready: data export & account deletion are first-class.

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- [`docs/AI_PIPELINE.md`](docs/AI_PIPELINE.md)
- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md)
- [`docs/CONFIGURATION.md`](docs/CONFIGURATION.md)
- [`docs/STATUS.md`](docs/STATUS.md) — what's implemented vs. scaffolded
