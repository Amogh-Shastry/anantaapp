# The AI Pipeline

Every user turn flows through these stages, orchestrated by
[`PipelineService`](../apps/api/src/modules/ai/pipeline/pipeline.service.ts):

```
Speech-to-Text → Language Detection → Emotion Detection → Intent Detection
   → Conversation Memory → Scripture Retrieval (RAG) → LLM → Safety Layer
   → Text Response → Text-to-Speech
```

| Stage | Where | Notes |
| --- | --- | --- |
| Speech-to-Text | `ai/speech` | Provider-agnostic (Google/Whisper). `mock` runs the pipeline without speech keys. |
| Language detection | `ai/detection` | Unicode-script heuristics for all 11 languages; Ananta always replies in the user's language. |
| Emotion detection | `ai/detection` | Keyword lexicon → `Emotion`; tunes the empathy of the response. |
| Intent detection | `ai/detection` | Keyword lexicon → `Intent`; drives scripture routing. |
| Conversation memory | `pipeline` | Recent turns (consent-gated in product) provide context. |
| Scripture retrieval (RAG) | `scripture` | pgvector cosine search biased by `INTENT_SOURCE_ROUTING`; keyword fallback in dev. |
| LLM | `ai/llm` | **Claude `claude-opus-4-8`**, adaptive thinking, structured output for the six-part response. |
| Safety layer | `ai/safety` | High-recall crisis screen; can override ordinary guidance with help-directing care. |
| Text-to-Speech | `ai/speech` | Calm, warm voice profile; never impersonates a deity. |

## Intent → scripture routing

Defined once in [`packages/types/src/intent.ts`](../packages/types/src/intent.ts) and used by both the backend RAG and the offline mock:

| Intent | Sources |
| --- | --- |
| Finance | Chanakya Niti |
| Career | Bhagavad Gita |
| Relationships | Ramcharitmanas + Bhagavad Gita |
| Fear | Bhagavad Gita |
| Purpose | Upanishads |
| Leadership | Bhagavad Gita + Chanakya Niti |
| Grief | Bhagavad Gita **Chapter 2** |

## The response contract

Every assistant message contains six elements (woven naturally, not labeled): **empathy, wisdom, scripture, explanation, practical action, reflection question** — see `StructuredResponse` in `@ananta/types`. Claude is constrained to this shape via structured outputs.

## Guardrails (enforced in the system prompt + code)

- **Never claims to be a deity.** Ananta is an AI guide inspired by Sanatana Dharma.
- **Never fabricates scripture.** It may only cite verses present in the retrieved set; the orchestrator maps cited references back to real verse objects and drops anything unmatched.
- **Never preaches or shames.**
- **Crisis safety takes priority** over ordinary guidance.

## Why Claude

The conversational LLM is Anthropic Claude (`claude-opus-4-8`) via the official `@anthropic-ai/sdk`. Adaptive thinking is enabled for this reasoning-sensitive task; structured outputs guarantee the six-part JSON; `refusal` stop reasons fall back to a safe, gentle message.
