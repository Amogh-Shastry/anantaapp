# Architecture

Ananta is a TypeScript monorepo (npm workspaces) with two apps and three shared packages.

```
apps/mobile   Expo (React Native) — iOS, Android, and Web from one codebase
apps/api      NestJS backend — REST + the AI pipeline
packages/types  Shared domain model + Zod schemas (single source of truth)
packages/i18n   11-language localization
packages/config Validated environment configuration
```

## Principles

- **Clean Architecture.** Each side separates domain (types) → application (services/repositories) → infrastructure (Prisma, HTTP, Anthropic SDK) → presentation (controllers / screens).
- **Repository Pattern.** The mobile app talks only to repository *interfaces* ([`apps/mobile/src/data/repositories.ts`](../apps/mobile/src/data/repositories.ts)); a DI container ([`container.ts`](../apps/mobile/src/data/container.ts)) swaps a mock implementation for the HTTP one with one env flag (`EXPO_PUBLIC_USE_MOCKS`).
- **Dependency Injection.** NestJS providers on the backend; a React-context container on the app.
- **Feature-based modules.** Both apps are organized by feature, not by layer-type.
- **End-to-end type safety.** `@ananta/types` is imported by both apps, so a change to a DTO surfaces as a type error on both sides.

## Mobile (`apps/mobile`)

```
src/
  components/ui/   Design-system primitives (Screen, GlassCard, Button, TalkButton, …)
  data/            repositories (interfaces), http/ + mock/ impls, DI container, React Query hooks
  features/        One folder per screen (splash, auth, onboarding, dashboard, chat, voice,
                   wisdom, journal, meditation, profile)
  navigation/      React Navigation stacks + custom glass bottom tab bar
  providers/       Auth, i18n providers
  theme/           Design tokens, fonts
  lib/             apiClient, storage (secure), crypto (E2EE), queryClient, env
```

The app runs against the **mock data layer by default**, so it is fully explorable without the backend. Set `EXPO_PUBLIC_USE_MOCKS=false` and point `EXPO_PUBLIC_API_URL` at the API to use the real backend.

## Backend (`apps/api`)

```
src/
  common/          PrismaService, EnvService (validated config), CommonModule (global)
  modules/
    auth/          JWT (access+refresh), email/OAuth/guest, Passport strategy + guard
    users/         profile, onboarding, preferences, GDPR export/delete
    astrology/     computes the private Vedic profile (never displayed)
    scripture/     RAG: embeddings provider + pgvector retrieval with intent routing
    ai/            the pipeline: detection, safety, speech, Claude LLM, orchestrator
    conversations/ list + message history
    dashboard/     meaningful (non-astrology) dashboard sections
    wisdom/        daily verse
    journal/       entries (E2EE-aware)
    meditation/    catalog
```

## Data flow for a chat turn

1. App calls `repos.chat.send()` → `POST /ai/message` (or the mock pipeline offline).
2. `PipelineService` runs every stage and persists both messages.
3. Response (`PipelineResponse`) includes the final text, the structured six-part breakdown, cited verses, and a per-stage trace.

See [`AI_PIPELINE.md`](AI_PIPELINE.md).
