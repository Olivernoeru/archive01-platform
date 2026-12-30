require('dotenv').config();

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'archive01',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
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