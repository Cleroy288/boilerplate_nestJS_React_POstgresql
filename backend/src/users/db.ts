import { Pool } from 'pg';

export const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'app',
  password: 'postgres',
  port: 5432,
});

export type UserRow = {
  id: number;
  email: string;
  password: string;
  name: string;
};
