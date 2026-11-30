import type { z } from 'zod';

export abstract class D1Repository {
  protected readonly db: D1Database;

  constructor(db: D1Database) {
    this.db = db;
  }

  protected placeholders(count: number): string {
    return Array.from({ length: count }, () => '?').join(', ');
  }

  protected async all<T>(statement: D1PreparedStatement, schema: z.ZodType<T>): Promise<T[]> {
    const { results } = await statement.all();
    return results.map((row) => schema.parse(row));
  }
}
