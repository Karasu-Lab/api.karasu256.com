import { z } from 'zod';
import { AuthApiRepository } from './auth-api-repository';

const userProfileSchema = z.object({ id: z.string(), name: z.string().nullable() });
const userImageSchema = z.object({ image: z.string().nullable() });

export type UserProfile = z.infer<typeof userProfileSchema> & { image: string | null };

export class UserProfileRepository extends AuthApiRepository {
  async find(userId: string): Promise<UserProfile | null> {
    const [profile, image] = await Promise.all([this.findName(userId), this.findImage(userId)]);
    return profile && image ? { ...profile, image: image.image } : null;
  }

  async updateName(userId: string, name: string | null): Promise<UserProfile | null> {
    const profile = await this.parse(await this.request(this.userPath(userId, 'profile'), 'PATCH', { name }), userProfileSchema);
    const image = profile ? await this.findImage(userId) : null;
    return profile && image ? { ...profile, image: image.image } : null;
  }

  async findImage(userId: string): Promise<{ image: string | null } | null> {
    return this.parse(await this.request(this.userPath(userId, 'image'), 'GET'), userImageSchema);
  }

  async updateImage(userId: string, image: string | null): Promise<boolean> {
    return (await this.parse(await this.request(this.userPath(userId, 'image'), 'POST', { image }), userImageSchema)) !== null;
  }

  private async findName(userId: string): Promise<z.infer<typeof userProfileSchema> | null> {
    return this.parse(await this.request(this.userPath(userId, 'profile'), 'GET'), userProfileSchema);
  }
}
