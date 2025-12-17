import { QueryResult } from 'pg';
import { pool, UserRow } from './db';
import { User } from './user.model';

export interface UpdateUserData {
  email?: string;
  password?: string;
  name?: string;
}

export async function updateUser(
  id: number,
  data: UpdateUserData,
): Promise<User | null> {
  const fields: string[] = [];
  const values: (string | number)[] = [];
  let paramIndex = 1;

  if (data.email !== undefined) {
    fields.push(`email = $${paramIndex++}`);
    values.push(data.email);
  }
  if (data.password !== undefined) {
    fields.push(`password = $${paramIndex++}`);
    values.push(data.password);
  }
  if (data.name !== undefined) {
    fields.push(`name = $${paramIndex++}`);
    values.push(data.name);
  }

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(id);
  const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;

  try {
    const result: QueryResult<UserRow> = await pool.query<UserRow>(
      query,
      values,
    );
    const user = result.rows[0];
    if (!user) {
      return null;
    }
    return new User(user.id, user.email, user.password, user.name);
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Failed to update user: ${err.message}`);
    }
    throw err;
  }
}
