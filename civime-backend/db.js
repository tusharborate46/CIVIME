const { Pool } = require('pg');
require('dotenv').config();

const urlFromEnv =
  process.env.DATABASE_URL ||
  (process.env.DB_HOST && process.env.DB_HOST.startsWith('postgres')
    ? process.env.DB_HOST
    : null);

const pool = urlFromEnv
  ? new Pool({
      connectionString: urlFromEnv,
      ssl: { rejectUnauthorized: false },
      family: 4,
    })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      database: process.env.DB_NAME || 'civime_db',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD,
      family: 4,
    });

module.exports = pool;