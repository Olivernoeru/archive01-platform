require('dotenv').config();
const { pool } = require('./db');
const bcrypt = require('bcryptjs');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function setupAdmin() {
  try {
    const username = await ask('Masukkan username Admin pertama: ');
    if (!username || !username.trim()) {
      console.error('[SETUP] Username tidak boleh kosong.');
      process.exit(1);
    }

    const password = await ask('Masukkan password Admin pertama (tidak akan ditampilkan): ');
    if (!password || password.length < 6) {
      console.error('[SETUP] Password minimal 6 karakter.');
      process.exit(1);
    }

    // Cek apakah sudah ada admin
    const [existing] = await pool.query(
      'SELECT COUNT(*) AS cnt FROM admin WHERE username = ?',
      [username.trim()]
    );

    if (existing[0].cnt > 0) {
      console.error(`[SETUP] Admin dengan username "${username}" sudah ada.`);
      process.exit(1);
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    await pool.query(
      'INSERT INTO admin (username, password_hash) VALUES (?, ?)',
      [username.trim(), passwordHash]
    );

    console.log(`[SETUP] Admin "${username}" berhasil dibuat.`);
  } catch (err) {
    console.error('[SETUP] Gagal membuat admin:', err.message);
    process.exit(1);
  } finally {
    rl.close();
    pool.end();
  }
}

setupAdmin();