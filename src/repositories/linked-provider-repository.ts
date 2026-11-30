import { z } from 'zod';
import { AuthApiRepository } from './auth-api-repository';

const linkedProvidersSchema = z.object({ providerIds: z.array(z.string()) });

export class LinkedProviderRepository extends AuthApiRepository {
  async list(userId: string): Promise<string[]> {
    const linked = await this.parse(await this.request(this.userPath(userId, 'linked-providers'), 'GET'), linkedProvidersSchema);
    return linked?.providerIds ?? [];
  }

  async delete(userId: string, providerId: string): Promise<boolean> {
    const res = await this.request(this.userPath(userId, `linked-providers/${encodeURIComponent(providerId)}`), 'DELETE');
    if (res.status === 404) return false;
    this.assertOk(res);
    return true;
  }
}
