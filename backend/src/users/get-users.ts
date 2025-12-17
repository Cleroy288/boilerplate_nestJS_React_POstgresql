import { QueryResult } from 'pg';
import { pool, UserRow } from './db';
import { User } from './user.model';

export async function getUsers(): Promise<User[]> {
  const query = 'SELECT * FROM users';

  try {
    const result: QueryResult<UserRow> = await pool.query<UserRow>(query);
    return result.rows.map(
      (row) => new User(row.id, row.email, row.password, row.name),
    );
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Failed to fetch users: ${err.message}`);
    }
    throw err;
  }
}
