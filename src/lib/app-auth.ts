import { decodeJwt, importSPKI, jwtVerify, type JWTPayload } from 'jose';
import { z } from 'zod';

export const appAuthConfigSchema = z.object({
  registrationPath: z.string().startsWith('/').default('/.well-known/app-public-key'),
  resolutionTtlMs: z.number().int().positive().default(60_000),
  local: z.boolean().default(false),
});

export type AppAuthConfig = z.infer<typeof appAuthConfigSchema>;

const appRegistrationSchema = z.object({
  appId: z.string(),
  publicKey: z.string().min(1),
});

const appTokenPayloadSchema = z.object({
  sub: z.string().min(1),
  jti: z.string().min(1),
  exp: z.number(),
  method: z.string(),
  path: z.string(),
  bodySha256: z.string(),
});

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function spkiFromBase64(base64: string): string {
  const lines = base64.replace(/\s+/g, '').match(/.{1,64}/g) ?? [];
  return `-----BEGIN PUBLIC KEY-----\n${lines.join('\n')}\n-----END PUBLIC KEY-----`;
}

export function internalUserId(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);
  const internal = segments[0] === 'api' && segments[1] === 'v1' ? segments.slice(2) : segments;
  if (internal[0] !== 'internal' || internal[1] !== 'users' || !internal[2]) return null;
  return decodeURIComponent(internal[2]);
}

const seenTokenIds = new Map<string, number>();

function consumeTokenId(jti: string, exp: number): boolean {
  const nowSeconds = Math.floor(Date.now() / 1000);
  for (const [id, expiry] of seenTokenIds) {
    if (expiry <= nowSeconds) seenTokenIds.delete(id);
  }
  if (seenTokenIds.has(jti)) return false;
  seenTokenIds.set(jti, exp);
  return true;
}

const appIdSchema = z.string().regex(/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/i);

interface ResolvedApp {
  publicKey: string;
  expiresAt: number;
}

const resolvedApps = new Map<string, ResolvedApp>();

async function resolveAppPublicKey(issuer: string, config: AppAuthConfig): Promise<string | null> {
  const cached = resolvedApps.get(issuer);
  if (cached && cached.expiresAt > Date.now()) return cached.publicKey;
  const validIssuer = config.local
    ? z
        .string()
        .regex(/^localhost:\d+$/)
        .safeParse(issuer).success
    : appIdSchema.safeParse(issuer).success && !issuer.includes('..');
  if (!validIssuer) return null;
  try {
    const res = await fetch(`${config.local ? 'http' : 'https'}://${issuer}${config.registrationPath}`, {
      headers: { accept: 'application/json' },
    });
    if (!res.ok) return null;
    const parsed = appRegistrationSchema.safeParse(await res.json());
    if (!parsed.success || parsed.data.appId !== issuer) return null;
    resolvedApps.set(issuer, { publicKey: parsed.data.publicKey, expiresAt: Date.now() + config.resolutionTtlMs });
    return parsed.data.publicKey;
  } catch {
    return null;
  }
}

export async function verifyAppToken(request: Request, bodyText: string, configInput?: Partial<AppAuthConfig>): Promise<boolean> {
  const config = appAuthConfigSchema.parse(configInput ?? {});
  const token = request.headers.get('x-app-token');
  if (!token) return false;

  let issuer: string | undefined;
  try {
    issuer = decodeJwt(token).iss;
  } catch {
    return false;
  }
  if (!issuer) return false;
  const publicKey = await resolveAppPublicKey(issuer, config);
  if (!publicKey) return false;

  const url = new URL(request.url);
  const userId = internalUserId(url.pathname);
  if (!userId) return false;

  let payload: JWTPayload;
  try {
    const key = await importSPKI(spkiFromBase64(publicKey), 'EdDSA');
    const verified = await jwtVerify(token, key, {
      algorithms: ['EdDSA'],
      issuer,
      audience: url.origin,
    });
    payload = verified.payload;
  } catch {
    return false;
  }

  const parsed = appTokenPayloadSchema.safeParse(payload);
  if (!parsed.success) return false;
  const claims = parsed.data;

  if (claims.sub !== userId) return false;
  if (!consumeTokenId(claims.jti, claims.exp)) return false;
  if (claims.method !== request.method) return false;
  const legacyPath = url.pathname.startsWith('/api/v1/') ? url.pathname.slice('/api/v1'.length) : url.pathname;
  if (claims.path !== url.pathname && claims.path !== legacyPath) return false;
  if (claims.bodySha256 !== (await sha256Hex(bodyText))) return false;
  return true;
}
