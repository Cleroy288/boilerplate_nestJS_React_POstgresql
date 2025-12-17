import { QueryResult } from 'pg';
import { pool, UserRow } from './db';
import { User } from './user.model';

export async function getUserById(id: number): Promise<User | null> {
  const query = 'SELECT * FROM users WHERE id = $1';

  try {
    const result: QueryResult<UserRow> = await pool.query<UserRow>(query, [id]);
    const user = result.rows[0];
    if (!user) {
      return null;
    }
    return new User(user.id, user.email, user.password, user.name);
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Failed to fetch user: ${err.message}`);
    }
    throw err;
  }
}
