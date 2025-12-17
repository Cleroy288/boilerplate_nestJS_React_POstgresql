import { QueryResult } from 'pg';
import { pool, UserRow } from './db';
import { User } from './user.model';

export async function createUser(
  email: string,
  password: string,
  name: string,
): Promise<User> {
  const query =
    'INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING *';
  const values = [email, password, name];

  try {
    const result: QueryResult<UserRow> = await pool.query<UserRow>(
      query,
      values,
    );
    const user = result.rows[0];
    if (!user) {
      throw new Error('Failed to create user');
    }
    return new User(user.id, user.email, user.password, user.name);
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Failed to create user: ${err.message}`);
    }
    throw err;
  }
}
