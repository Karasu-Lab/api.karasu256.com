import { Elysia } from 'elysia';

/** Callers display what this worker reports about itself instead of inferring it from their own configuration. */
export const metaGet = (env: Env) =>
  new Elysia().get('/api/v1/meta', ({ request }) => ({
    apiUrl: new URL(request.url).origin,
    gitBranch: env.GIT_BRANCH,
  }));
