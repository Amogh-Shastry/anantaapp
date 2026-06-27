import { Injectable } from '@nestjs/common';
import { loadServerEnv, type ServerEnv } from '@ananta/config';

/** Provides the validated, typed server environment to the rest of the app. */
@Injectable()
export class EnvService {
  readonly env: ServerEnv = loadServerEnv();

  get<K extends keyof ServerEnv>(key: K): ServerEnv[K] {
    return this.env[key];
  }
}
