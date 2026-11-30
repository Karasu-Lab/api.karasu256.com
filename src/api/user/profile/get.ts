import { Elysia } from 'elysia';
import { deriveAuth, requirePermission } from '../../../lib/guards';
import { NotFoundError } from '../../../lib/errors';
import { UserProfileRepository } from '../../../repositories/user-profile-repository';

export const userProfileGet = (env: Env) =>
  new Elysia().derive(deriveAuth(env)).get(
    '/api/v1/user/profile',
    async ({ auth }) => {
      const user = await new UserProfileRepository(env).find(auth!.userId);
      if (!user) throw new NotFoundError();
      return { id: user.id, name: user.name, image: user.image };
    },
    { beforeHandle: requirePermission('users:profile.read') }
  );
