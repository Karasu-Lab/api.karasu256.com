import { Elysia } from 'elysia';
import { parseRawJson, requireInternalUser } from '../../../../../../lib/guards';
import { NotFoundError } from '../../../../../../lib/errors';
import { LinkedProviderRepository } from '../../../../../../repositories/linked-provider-repository';

export const internalUserLinkedProviderDelete = (env: Env) =>
  new Elysia()
    .onParse(parseRawJson)
    .onBeforeHandle(requireInternalUser(env))
    .delete('/api/v1/internal/users/:userId/linked-providers/:providerId', async ({ params, set }) => {
      if (!(await new LinkedProviderRepository(env).delete(params.userId, params.providerId))) throw new NotFoundError('Not found');
      set.status = 204;
      return null;
    });
