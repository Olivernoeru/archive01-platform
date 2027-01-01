require('dotenv').config();

const fs = require('fs');
const mysql = require('mysql2/promise');

const sslConfig =
  process.env.DB_SSL === 'true' || process.env.DB_SSL === '1'
    ? {
        rejectUnauthorized: true,
        ...(process.env.DB_SSL_CA
          ? {
              ca:
                fs.existsSync(process.env.DB_SSL_CA)
                  ? fs.readFileSync(process.env.DB_SSL_CA)
                  : process.env.DB_SSL_CA,
            }
          : {}),
      }
    : false;

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'archive01',
  ssl: sslConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ...(process.env.DB_CONNECT_TIMEOUT ? { connectTimeout: Number(process.env.DB_CONNECT_TIMEOUT) } : {}),
});

async function testConnection() {
  try {
    const conn = await pool.getConnection();
    conn.release();
    console.log('[DB] Terhubung ke database', process.env.DB_NAME);
  } catch (err) {
    console.error('[DB] Gagal terhubung ke database:', err.message);
    process.exit(1);
  }
}

module.exports = { pool, testConnection };