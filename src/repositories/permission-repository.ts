import { z } from 'zod';
import type { GrantedPermissionRecord, PermissionRecord, PermissionRepository } from '@karasu-lab/api-permissions';
import { D1Repository } from './d1-repository';

const permissionRowSchema = z.object({
  id: z.string(),
  public_id: z.string(),
});
type PermissionRow = z.infer<typeof permissionRowSchema>;

const grantedPermissionRowSchema = permissionRowSchema.extend({ api_key_id: z.string() });

function toRecord(row: PermissionRow): PermissionRecord {
  return { id: row.id, publicId: row.public_id };
}

export class D1PermissionRepository extends D1Repository implements PermissionRepository {
  async findActive(): Promise<PermissionRecord[]> {
    const rows = await this.all(
      this.db.prepare('SELECT id, public_id FROM permissions WHERE deleted_at IS NULL ORDER BY public_id ASC'),
      permissionRowSchema
    );
    return rows.map(toRecord);
  }

  async findActiveByPublicIds(publicIds: readonly string[]): Promise<PermissionRecord[]> {
    if (publicIds.length === 0) return [];
    const rows = await this.all(
      this.db
        .prepare(`SELECT id, public_id FROM permissions WHERE deleted_at IS NULL AND public_id IN (${this.placeholders(publicIds.length)})`)
        .bind(...publicIds),
      permissionRowSchema
    );
    return rows.map(toRecord);
  }

  async grant(apiKeyId: string, permissionIds: readonly string[]): Promise<void> {
    if (permissionIds.length === 0) return;
    await this.db.batch(permissionIds.map((permissionId) => this.insertGrant(apiKeyId, permissionId)));
  }

  async replaceGranted(apiKeyId: string, permissionIds: readonly string[]): Promise<void> {
    await this.db.batch([
      this.db.prepare('DELETE FROM api_key_permissions WHERE api_key_id = ?').bind(apiKeyId),
      ...permissionIds.map((permissionId) => this.insertGrant(apiKeyId, permissionId)),
    ]);
  }

  async findGranted(apiKeyIds: readonly string[]): Promise<GrantedPermissionRecord[]> {
    if (apiKeyIds.length === 0) return [];
    const rows = await this.all(
      this.db
        .prepare(
          `SELECT akp.api_key_id AS api_key_id, p.id AS id, p.public_id AS public_id
           FROM api_key_permissions akp
           JOIN permissions p ON p.id = akp.permission_id
           WHERE p.deleted_at IS NULL AND akp.api_key_id IN (${this.placeholders(apiKeyIds.length)})`
        )
        .bind(...apiKeyIds),
      grantedPermissionRowSchema
    );
    return rows.map((row) => ({ apiKeyId: row.api_key_id, permission: toRecord(row) }));
  }

  private insertGrant(apiKeyId: string, permissionId: string): D1PreparedStatement {
    return this.db.prepare('INSERT INTO api_key_permissions (api_key_id, permission_id) VALUES (?, ?)').bind(apiKeyId, permissionId);
  }
}
