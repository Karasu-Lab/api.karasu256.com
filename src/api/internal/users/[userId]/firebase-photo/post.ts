import { Elysia } from 'elysia';
import { z } from 'zod';
import { getFirebasePhotoURL, setFirebasePhotoURL } from '../../../../../lib/firebase';
import { parseRawJson, requireInternalUser } from '../../../../../lib/guards';
import { FirebaseLinkRepository } from '../../../../../repositories/firebase-link-repository';

const photoBodySchema = z.object({ photoURL: z.string().nullable() });

export const internalUserFirebasePhotoPost = (env: Env) =>
  new Elysia()
    .onParse(parseRawJson)
    .onBeforeHandle(requireInternalUser(env))
    .post('/api/v1/internal/users/:userId/firebase-photo', async ({ params, body }) => {
      const parsed = photoBodySchema.safeParse(body);
      if (!parsed.success) throw parsed.error;
      const firebaseUid = await new FirebaseLinkRepository(env).findUid(params.userId);
      if (!firebaseUid) return { linked: false, previousPhotoURL: null };
      const previousPhotoURL = await getFirebasePhotoURL(env, firebaseUid);
      await setFirebasePhotoURL(env, firebaseUid, parsed.data.photoURL);
      return { linked: true, previousPhotoURL };
    });
