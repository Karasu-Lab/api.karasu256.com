import { z } from 'zod';
import { AuthApiRepository } from './auth-api-repository';

const firebaseUidSchema = z.object({ firebaseUid: z.string().nullable() });

export class FirebaseLinkRepository extends AuthApiRepository {
  async findUid(userId: string): Promise<string | null> {
    const link = await this.parse(await this.request(this.userPath(userId, 'firebase-uid'), 'GET'), firebaseUidSchema);
    return link?.firebaseUid ?? null;
  }
}
