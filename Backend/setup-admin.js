require('dotenv').config();
const { pool } = require('./db');
const bcrypt = require('bcryptjs');
const readline = require('readline');

function ask(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

function askPassword(question) {
  return new Promise((resolve, reject) => {
    process.stdout.write(question);

    let password = '';
    let cleaned = false;
    let rawModeActive = false;

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;

      process.stdin.removeListener('data', onData);
      process.removeListener('exit', cleanup);

      if (rawModeActive && process.stdin.isTTY && typeof process.stdin.setRawMode === 'function') {
        try {
          process.stdin.setRawMode(false);
        } catch (_) {
          // Abaikan jika stream sudah tertutup
        }
        rawModeActive = false;
      }

      process.stdin.pause();
    };

    const onData = (chunk) => {
      const str = typeof chunk === 'string' ? chunk : chunk.toString('utf8');

      // Abaikan escape sequence (tombol panah, Home/End, Delete, function keys)
      if (str.startsWith('\x1b')) {
        return;
      }

      for (const ch of str) {
        // Enter / Return
        if (ch === '\r' || ch === '\n') {
          process.stdout.write('\n');
          cleanup();
          resolve(password);
          return;
        }

        // Ctrl+C
        if (ch === '\u0003') {
          process.stdout.write('\n');
          cleanup();
          reject(new Error('Input dibatalkan oleh pengguna.'));
          return;
        }

        // Ctrl+D
        if (ch === '\u0004') {
          process.stdout.write('\n');
          cleanup();
          resolve(password);
          return;
        }

        // Backspace / DEL
        if (ch === '\u007f' || ch === '\b') {
          if (password.length > 0) {
            password = Array.from(password).slice(0, -1).join('');
          }
          continue;
        }

        // Karakter printable saja (tidak ditampilkan ke terminal)
        if (ch >= ' ') {
          password += ch;
        }
      }
    };

    try {
      process.once('exit', cleanup);
      if (process.stdin.isTTY && typeof process.stdin.setRawMode === 'function') {
        process.stdin.setRawMode(true);
        rawModeActive = true;
      }
      process.stdin.setEncoding('utf8');
      process.stdin.resume();
      process.stdin.on('data', onData);
    } catch (err) {
      cleanup();
      reject(err);
    }
  });
}

async function setupAdmin() {
  try {
    const username = await ask('Masukkan username Admin pertama: ');
    if (!username || !username.trim()) {
      console.error('[SETUP] Username tidak boleh kosong.');
      process.exit(1);
    }

    const password = await askPassword('Masukkan password Admin pertama (tidak akan ditampilkan): ');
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
    pool.end();
  }
}

setupAdmin();