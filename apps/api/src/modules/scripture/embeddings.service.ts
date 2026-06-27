import { Injectable, Logger } from '@nestjs/common';
import { EnvService } from '../../common/env.service';

/**
 * Embeddings provider abstraction for RAG. Real providers (Voyage, OpenAI) plug
 * in here; a deterministic local hash embedding is used in dev/offline mode so
 * the pipeline runs without external keys. The dimension is configurable via
 * EMBEDDINGS_DIM and must match the pgvector column.
 */
@Injectable()
export class EmbeddingsService {
  private readonly logger = new Logger(EmbeddingsService.name);
  private readonly dim: number;
  private readonly provider: string;

  constructor(private readonly envService: EnvService) {
    this.dim = this.envService.get('EMBEDDINGS_DIM');
    this.provider = this.envService.get('EMBEDDINGS_PROVIDER');
  }

  get dimension(): number {
    return this.dim;
  }

  get isMock(): boolean {
    return this.provider === 'mock';
  }

  async embed(text: string): Promise<number[]> {
    switch (this.provider) {
      case 'voyage':
        return this.embedVoyage(text);
      case 'mock':
      default:
        return this.embedLocalHash(text);
    }
  }

  private async embedVoyage(text: string): Promise<number[]> {
    const apiKey = this.envService.get('EMBEDDINGS_API_KEY');
    if (!apiKey) {
      this.logger.warn('EMBEDDINGS_API_KEY missing; falling back to local hash embeddings.');
      return this.embedLocalHash(text);
    }
    const res = await fetch('https://api.voyageai.com/v1/embeddings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ input: text, model: this.envService.get('EMBEDDINGS_MODEL') }),
    });
    if (!res.ok) {
      this.logger.error(`Voyage embeddings failed (${res.status}); using local fallback.`);
      return this.embedLocalHash(text);
    }
    const json = (await res.json()) as { data: { embedding: number[] }[] };
    return json.data[0]?.embedding ?? this.embedLocalHash(text);
  }

  /**
   * Deterministic bag-of-words hash embedding — NOT semantically meaningful,
   * but stable and dependency-free. Lets RAG plumbing run end-to-end in dev.
   */
  private embedLocalHash(text: string): number[] {
    const vec = new Array<number>(this.dim).fill(0);
    for (const token of text.toLowerCase().split(/\W+/).filter(Boolean)) {
      let h = 2166136261;
      for (let i = 0; i < token.length; i++) {
        h ^= token.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      const idx = Math.abs(h) % this.dim;
      vec[idx] += 1;
    }
    const norm = Math.sqrt(vec.reduce((s, v) => s + v * v, 0)) || 1;
    return vec.map((v) => v / norm);
  }
}
