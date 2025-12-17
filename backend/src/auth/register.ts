import { QueryResult } from 'pg';
import { pool, UserRow } from '../users/db';

export interface RegisterSuccess {
  username: string;
}

export interface RegisterError {
  type: 'email_taken' | 'name_taken' | 'password_mismatch';
  message: string;
}

async function isEmailTaken(email: string): Promise<boolean> {
  const query = 'SELECT id FROM users WHERE email = $1';
  const result = await pool.query<{ id: number }>(query, [email]);
  return result.rowCount !== null && result.rowCount > 0;
}

async function isNameTaken(name: string): Promise<boolean> {
  const query = 'SELECT id FROM users WHERE name = $1';
  const result = await pool.query<{ id: number }>(query, [name]);
  return result.rowCount !== null && result.rowCount > 0;
}

/**
 * Registers a new user and returns their username on success
 * Session creation is handled by SessionService in the controller
 */
export async function registerUser(
  email: string,
  password: string,
  confirmPassword: string,
  name: string,
): Promise<RegisterSuccess | RegisterError> {
  try {
    // Check if passwords match
    if (password !== confirmPassword) {
      return { type: 'password_mismatch', message: 'Passwords do not match' };
    }

    // Check if email is already taken
    if (await isEmailTaken(email)) {
      return { type: 'email_taken', message: 'Email is already registered' };
    }

    // Check if name is already taken
    if (await isNameTaken(name)) {
      return { type: 'name_taken', message: 'Username is already taken' };
    }

    // Create the user
    const insertQuery =
      'INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING *';
    const result: QueryResult<UserRow> = await pool.query<UserRow>(
      insertQuery,
      [email, password, name],
    );

    const user = result.rows[0];
    if (!user) {
      throw new Error('Failed to create user');
    }

    return { username: user.name };
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Registration failed: ${err.message}`);
    }
    throw err;
  }
}

export function isRegisterError(
  result: RegisterSuccess | RegisterError,
): result is RegisterError {
  return 'type' in result;
}
