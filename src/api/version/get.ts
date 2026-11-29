import { Elysia } from 'elysia';

export const versionGet = (env: Env) => new Elysia().get('/api/version', () => ({ version: env.SERVER_VERSION ?? '' }));
