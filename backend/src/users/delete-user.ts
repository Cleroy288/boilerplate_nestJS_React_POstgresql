import { QueryResult } from 'pg';
import { pool, UserRow } from './db';

export async function deleteUser(id: number): Promise<boolean> {
  const query = 'DELETE FROM users WHERE id = $1 RETURNING *';

  try {
    const result: QueryResult<UserRow> = await pool.query<UserRow>(query, [id]);
    return result.rowCount !== null && result.rowCount > 0;
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Failed to delete user: ${err.message}`);
    }
    throw err;
  }
}
