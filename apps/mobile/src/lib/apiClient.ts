import type { ApiError } from '@ananta/types';
import { env } from './env';
import { secureStorage, StorageKeys } from './storage';

export class ApiRequestError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: ApiError | null,
    message: string,
  ) {
    super(message);
    this.name = 'ApiRequestError';
  }
}

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
  /** Skip attaching the Authorization header. */
  anonymous?: boolean;
};

/**
 * Thin, typed fetch wrapper. Attaches the bearer token, JSON-encodes bodies,
 * and surfaces structured `ApiError`s. Token refresh is delegated to the auth
 * repository (single-responsibility); this client only reads the stored token.
 */
export class HttpClient {
  constructor(private readonly baseUrl: string = env.EXPO_PUBLIC_API_URL) {}

  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { body, anonymous, headers, ...rest } = options;
    const finalHeaders: Record<string, string> = {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(headers as Record<string, string>),
    };

    if (!anonymous) {
      const token = await secureStorage.get(StorageKeys.accessToken);
      if (token) finalHeaders.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      ...rest,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (response.status === 204) return undefined as T;

    const text = await response.text();
    const json = text ? safeJson(text) : null;

    if (!response.ok) {
      throw new ApiRequestError(
        response.status,
        json as ApiError | null,
        (json as ApiError)?.message?.toString() ?? response.statusText,
      );
    }
    return json as T;
  }

  get<T>(path: string, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: 'GET' });
  }
  post<T>(path: string, body?: unknown, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: 'POST', body });
  }
  patch<T>(path: string, body?: unknown, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: 'PATCH', body });
  }
  delete<T>(path: string, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: 'DELETE' });
  }
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export const httpClient = new HttpClient();
