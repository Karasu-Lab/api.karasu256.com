import { Elysia } from 'elysia';
import { z } from 'zod';
import { deriveAuth, requirePermission } from '../../../lib/guards';
import { NotFoundError } from '../../../lib/errors';
import { UserProfileRepository } from '../../../repositories/user-profile-repository';

const updateProfileBodySchema = z.object({ name: z.string().nullable() });

export const userProfilePatch = (env: Env) =>
  new Elysia().derive(deriveAuth(env)).patch(
    '/api/v1/user/profile',
    async ({ auth, body }) => {
      const parsed = updateProfileBodySchema.safeParse(body);
      if (!parsed.success) throw parsed.error;
      const user = await new UserProfileRepository(env).updateName(auth!.userId, parsed.data.name);
      if (!user) throw new NotFoundError();
      return { id: user.id, name: user.name, image: user.image };
    },
    { beforeHandle: requirePermission('users:profile.write') }
  );
