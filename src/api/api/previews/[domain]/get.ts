import { Elysia } from 'elysia';
import { listPreviews } from '../../../../lib/previews';

export const apiPreviewsGet = (env: Env) =>
  new Elysia().get('/api/v1/previews/:domain', ({ params }) => listPreviews(env, params.domain));
