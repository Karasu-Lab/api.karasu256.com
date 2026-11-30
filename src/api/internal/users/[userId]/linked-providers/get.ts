import { Elysia } from 'elysia';
import { parseRawJson, requireInternalUser } from '../../../../../lib/guards';
import { LinkedProviderRepository } from '../../../../../repositories/linked-provider-repository';

export const internalUserLinkedProvidersGet = (env: Env) =>
  new Elysia()
    .onParse(parseRawJson)
    .onBeforeHandle(requireInternalUser(env))
    .get('/api/v1/internal/users/:userId/linked-providers', async ({ params }) => {
      return { providerIds: await new LinkedProviderRepository(env).list(params.userId) };
    });
