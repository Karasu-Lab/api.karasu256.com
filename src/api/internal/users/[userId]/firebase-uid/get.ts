import { Elysia } from 'elysia';
import { parseRawJson, requireInternalUser } from '../../../../../lib/guards';
import { FirebaseLinkRepository } from '../../../../../repositories/firebase-link-repository';

export const internalUserFirebaseUidGet = (env: Env) =>
  new Elysia()
    .onParse(parseRawJson)
    .onBeforeHandle(requireInternalUser(env))
    .get('/api/v1/internal/users/:userId/firebase-uid', async ({ params }) => {
      return { firebaseUid: await new FirebaseLinkRepository(env).findUid(params.userId) };
    });
