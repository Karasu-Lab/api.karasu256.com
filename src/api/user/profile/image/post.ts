import { Elysia, t } from 'elysia';
import { deriveAuth, requirePermission } from '../../../../lib/guards';
import { avatarKey } from '../../../../lib/images';
import { BadRequestError, NotFoundError, PayloadTooLargeError } from '../../../../lib/errors';
import { UserProfileRepository } from '../../../../repositories/user-profile-repository';

export const userProfileImagePost = (env: Env) =>
  new Elysia().derive(deriveAuth(env)).post(
    '/api/v1/user/profile/image',
    async ({ auth, body }) => {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(body.file.type)) throw new BadRequestError('Unsupported image type. Allowed: jpeg, png, webp.');
      if (body.file.size > 5 * 1024 * 1024) throw new PayloadTooLargeError('File exceeds 5 MB limit');

      const key = avatarKey(auth!.userId);
      await env.CLOUDFLARE_IMAGES.put(key, await body.file.arrayBuffer(), { httpMetadata: { contentType: body.file.type } });

      const image = `${env.CDN_BASE_URL}/${key}`;
      if (!(await new UserProfileRepository(env).updateImage(auth!.userId, image))) throw new NotFoundError();
      return { image };
    },
    { beforeHandle: requirePermission('users:profile.write'), body: t.Object({ file: t.File() }) }
  );
