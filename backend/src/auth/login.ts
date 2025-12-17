import { QueryResult } from 'pg';
import { pool, UserRow } from '../users/db';

/**
 * Validates user credentials and returns the username if valid
 * Session creation is handled by SessionService in the controller
 */
export async function loginUser(
  email: string,
  password: string,
): Promise<string | null> {
  const query = 'SELECT * FROM users WHERE email = $1 AND password = $2';

  try {
    const result: QueryResult<UserRow> = await pool.query<UserRow>(query, [
      email,
      password,
    ]);
    const user = result.rows[0];

    if (!user) {
      return null;
    }

    return user.name;
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Login failed: ${err.message}`);
    }
    throw err;
  }
}
