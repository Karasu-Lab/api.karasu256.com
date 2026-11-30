import type { z } from 'zod';
import { signRequest } from '@karasu-lab/utils/server';
import { vercelProtectionBypassHeaders } from '@karasu-lab/utils/server/vercel-bypass';

export abstract class AuthApiRepository {
  protected readonly env: Env;

  constructor(env: Env) {
    this.env = env;
  }

  protected userPath(userId: string, suffix: string): string {
    return `/api/internal/users/${encodeURIComponent(userId)}/${suffix}`;
  }

  protected request(path: string, method: string, json?: unknown): Promise<Response> {
    const url = `${this.env.AUTH_URL}${path}`;
    const body = json === undefined ? '' : JSON.stringify(json);
    return fetch(url, {
      method,
      headers: {
        ...(json === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...signRequest({ secret: this.env.INTERNAL_API_SECRET, method, url, body }),
        ...vercelProtectionBypassHeaders(this.env.VERCEL_PROTECTION_BYPASS_SECRET),
      },
      ...(json === undefined ? {} : { body }),
    });
  }

  protected async parse<T>(res: Response, schema: z.ZodType<T>): Promise<T | null> {
    if (res.status === 404) return null;
    this.assertOk(res);
    return schema.parse(await res.json());
  }

  protected assertOk(res: Response): void {
    if (!res.ok) throw new Error(`api-auth.karasu256.com responded ${res.status} for ${res.url}`);
  }
}
