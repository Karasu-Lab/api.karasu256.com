import { PermissionService } from '@karasu-lab/api-permissions';
import { D1PermissionRepository } from '../repositories/permission-repository';

export function withPermissionService<T>(env: Env, work: (service: PermissionService) => Promise<T>): Promise<T> {
  return work(new PermissionService(new D1PermissionRepository(env.DB)));
}
