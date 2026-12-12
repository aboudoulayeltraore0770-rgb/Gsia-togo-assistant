const { Pool } = require('pg');
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL est obligatoire.');
const pool = new Pool({ connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 10, idleTimeoutMillis: 30000, connectionTimeoutMillis: 10000 });
pool.on('error', e => console.error('Erreur PostgreSQL :', e.message));
module.exports = pool;
