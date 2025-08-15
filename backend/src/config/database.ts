/**
 * database.ts
 * Generated for: Test Project Platform
 * Generated at: 2025-08-15T04:03:20.031Z
 * Auto Project Maker - Enterprise Code Generator
 */

import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

export const query = (text: string, params?: any[]) => pool.query(text, params);

export default pool;
