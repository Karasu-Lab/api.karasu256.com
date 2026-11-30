import { Elysia, NotFoundError } from 'elysia';
import { z } from 'zod';
import { parseRawJson, requireInternalUser } from '../../../../../lib/guards';
import { UserProfileRepository } from '../../../../../repositories/user-profile-repository';

const imageBodySchema = z.object({ image: z.string().max(2048).nullable() });

export const internalUserImagePost = (env: Env) =>
  new Elysia()
    .onParse(parseRawJson)
    .onBeforeHandle(requireInternalUser(env))
    .post('/api/v1/internal/users/:userId/image', async ({ params, body }) => {
      const parsed = imageBodySchema.safeParse(body);
      if (!parsed.success) throw parsed.error;
      if (!(await new UserProfileRepository(env).updateImage(params.userId, parsed.data.image))) throw new NotFoundError();
      return { image: parsed.data.image };
    });
