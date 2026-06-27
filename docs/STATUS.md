# Implementation Status

An honest map of what is fully built versus scaffolded. This is a large
production spec; the foundation is complete and coherent, with clearly marked
seams where real external services plug in.

## ✅ Complete and runnable

- **Monorepo**: npm workspaces, shared TS config, Prettier, CI.
- **`@ananta/types`**: full domain model + Zod schemas, shared end-to-end. Unit-tested.
- **`@ananta/config`**: validated env for server + client.
- **`@ananta/i18n`**: 11-language scaffolding, English complete, Hindi sample, fallback + coverage helper.
- **Mobile/Web app**: all 10 screens matching the designs, navigation, glass bottom bar, theme + fonts, React Query + repositories + DI, **runs fully offline against the mock data layer**, E2EE journal crypto module, GDPR export/delete flows in the UI.
- **Backend**: NestJS with auth (JWT access+refresh, email/OAuth/guest), users + onboarding, dashboard, wisdom, journal, conversations, meditation modules; Prisma schema with pgvector; Docker + docker-compose; health check; rate limiting.
- **AI pipeline**: all stages wired and orchestrated — detection, safety, RAG, and **Claude (`claude-opus-4-8`) producing the structured six-part response**. Safety + detection are unit-tested.
- **Astrology**: computes the private profile from birth details (deterministic placeholder).

## 🔧 Scaffolded — works, but swap in a real provider for production

| Area | Current | Production path |
| --- | --- | --- |
| Embeddings | Deterministic local-hash vectors (`EMBEDDINGS_PROVIDER=mock`) | Set `voyage`/`openai` + key; re-embed verses |
| Speech (STT/TTS) | `mock` (pipeline runs without audio) | Google / Whisper / ElevenLabs behind `SpeechService` |
| Astrology | Deterministic placeholder math | Swiss Ephemeris (or equivalent) behind `AstrologyService` |
| Scripture corpus | ~8 seeded authentic verses | Full ingestion job over the indexed sources, per language, with embeddings |
| OAuth | Trusts a claim | Verify Google/Apple id tokens server-side |
| Detection | Heuristic (script ranges + lexicons) | Optional model-backed classifiers behind the same interface |
| Translations | English + Hindi sample | Fill the remaining 9 locale files |

## 🗺️ Not yet built (next iterations)

- Real-time voice streaming UI ↔ STT/TTS.
- Push notifications wiring (Firebase admin) — config is modeled.
- Sentry/PostHog instrumentation — config is modeled.
- Offline cache persistence for React Query (persist plugin).
- Verse "save", meditation playback/progress persistence, deep-dive content.
- Native build configs (EAS) and store assets.

## Verifying locally

- `npm test` runs the type, safety, detection, and mobile util tests.
- `npm run typecheck` checks both apps and all packages.
- The app is explorable immediately with `npm run mobile` (mock mode) — no backend or keys required.
