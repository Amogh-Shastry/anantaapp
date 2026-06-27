import { Injectable, Logger } from '@nestjs/common';
import {
  INTENT_SOURCE_ROUTING,
  type Intent,
  type LanguageCode,
  type RetrievedVerse,
  type ScriptureSource,
} from '@ananta/types';
import { PrismaService } from '../../common/prisma.service';
import { EmbeddingsService } from './embeddings.service';

/**
 * Scripture Retrieval (RAG). Embeds the query, then runs a pgvector cosine
 * search biased toward the sources mapped to the detected intent
 * (INTENT_SOURCE_ROUTING). Verses are NEVER generated — only retrieved.
 *
 * Falls back to a keyword search when embeddings are mock/unavailable so the
 * pipeline still returns real, cited verses in development.
 */
@Injectable()
export class ScriptureService {
  private readonly logger = new Logger(ScriptureService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly embeddings: EmbeddingsService,
  ) {}

  async retrieve(args: {
    query: string;
    intent: Intent;
    language: LanguageCode;
    limit?: number;
  }): Promise<RetrievedVerse[]> {
    const limit = args.limit ?? 3;
    const routing = INTENT_SOURCE_ROUTING[args.intent];
    const sources = routing.sources;

    try {
      if (!this.embeddings.isMock) {
        return await this.vectorSearch(args.query, sources, args.language, limit, routing.chapterHint);
      }
    } catch (err) {
      this.logger.warn(`Vector search failed, falling back to keyword search: ${String(err)}`);
    }
    return this.keywordSearch(args.query, sources, args.language, limit, routing.chapterHint);
  }

  /** pgvector cosine-distance search over the embedding column. */
  private async vectorSearch(
    query: string,
    sources: ScriptureSource[],
    language: LanguageCode,
    limit: number,
    chapterHint?: string,
  ): Promise<RetrievedVerse[]> {
    const queryVec = await this.embeddings.embed(query);
    const literal = `[${queryVec.join(',')}]`;
    // `1 - (embedding <=> query)` converts cosine distance to a 0..1 similarity.
    const rows = await this.prisma.$queryRawUnsafe<RawVerseRow[]>(
      `SELECT id, source, reference, chapter, verse, original, transliteration, translation, language, takeaway,
              1 - (embedding <=> $1::vector) AS score
       FROM "Verse"
       WHERE source = ANY($2)
         AND language = $3
         ${chapterHint ? 'AND (chapter = $5 OR $5 IS NULL)' : ''}
       ORDER BY embedding <=> $1::vector
       LIMIT $4`,
      literal,
      sources,
      language,
      limit,
      ...(chapterHint ? [chapterHint] : []),
    );
    return rows.map(toRetrievedVerse);
  }

  /** Dependency-free fallback: source-filtered keyword match. */
  private async keywordSearch(
    query: string,
    sources: ScriptureSource[],
    language: LanguageCode,
    limit: number,
    chapterHint?: string,
  ): Promise<RetrievedVerse[]> {
    const verses = await this.prisma.verse.findMany({
      where: {
        source: { in: sources },
        language,
        ...(chapterHint ? { chapter: chapterHint } : {}),
      },
      take: 25,
    });

    const terms = query.toLowerCase().split(/\W+/).filter((t) => t.length > 3);
    const scored = verses
      .map((v) => {
        const haystack = `${v.translation} ${v.takeaway ?? ''}`.toLowerCase();
        const hits = terms.reduce((n, t) => (haystack.includes(t) ? n + 1 : n), 0);
        return { v, score: terms.length ? hits / terms.length : 0.5 };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return scored.map(({ v, score }) => ({
      id: v.id,
      source: v.source as ScriptureSource,
      reference: v.reference,
      chapter: v.chapter ?? undefined,
      verse: v.verse ?? undefined,
      original: v.original ?? undefined,
      transliteration: v.transliteration ?? undefined,
      translation: v.translation,
      language: v.language as LanguageCode,
      takeaway: v.takeaway ?? undefined,
      score: Math.max(0.4, score),
    }));
  }
}

interface RawVerseRow {
  id: string;
  source: string;
  reference: string;
  chapter: string | null;
  verse: string | null;
  original: string | null;
  transliteration: string | null;
  translation: string;
  language: string;
  takeaway: string | null;
  score: number;
}

function toRetrievedVerse(r: RawVerseRow): RetrievedVerse {
  return {
    id: r.id,
    source: r.source as ScriptureSource,
    reference: r.reference,
    chapter: r.chapter ?? undefined,
    verse: r.verse ?? undefined,
    original: r.original ?? undefined,
    transliteration: r.transliteration ?? undefined,
    translation: r.translation,
    language: r.language as LanguageCode,
    takeaway: r.takeaway ?? undefined,
    score: Number(r.score),
  };
}
