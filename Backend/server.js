
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool, testConnection } = require('./db');
const { authenticateToken } = require('./middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET;
const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER;

const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const UPLOAD_DIR = path.join(__dirname, 'uploads');

// Buat folder uploads hanya di lingkungan non-Vercel (filesystem writable).
// Di Vercel filesystem read-only; foto produk baru memakai Cloudinary.
if (!process.env.VERCEL && !fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    const allowedExt = ['.jpg', '.jpeg', '.png', '.webp'];
    const allowedMime = ['image/jpeg', 'image/png', 'image/webp'];

    if (allowedExt.includes(ext) && allowedMime.includes(mime)) {
      cb(null, true);
    } else {
      cb(new Error('Hanya file JPG, JPEG, PNG, WEBP yang diizinkan (maks 5 MB)'));
    }
  },
});

async function uploadToCloudinary(buffer, originalName) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: 'image', folder: 'archive01/products' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
}

const corsOrigin = (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:3001,http://localhost:5173')
  .split(',')
  .map(origin => origin.trim());

app.use(cors({
  origin: corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

function dbStatusToAdmin(status) {
  return status === 'aktif' ? 'Tersedia' : 'Tidak Tersedia';
}

function adminStatusToDb(status) {
  return status === 'Tersedia' ? 'aktif' : 'tidak_aktif';
}

function generateSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '').replace(/^-+/, '');
}

function validateHarga(value) {
  if (value === undefined || value === null || value === '' || typeof value === 'boolean') {
    return { valid: false, message: 'Harga harus berupa angka yang valid' };
  }
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return { valid: false, message: 'Harga harus berupa angka yang valid' };
  }
  if (num <= 0) {
    return { valid: false, message: 'Harga harus lebih besar dari 0' };
  }
  return { valid: true, value: num };
}

function validateStok(value) {
  if (value === undefined || value === null || value === '' || typeof value === 'boolean') {
    return { valid: false, message: 'Stok harus berupa angka yang valid' };
  }
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return { valid: false, message: 'Stok harus berupa angka yang valid' };
  }
  if (!Number.isInteger(num)) {
    return { valid: false, message: 'Stok harus berupa bilangan bulat' };
  }
  if (num < 0) {
    return { valid: false, message: 'Stok tidak boleh negatif' };
  }
  return { valid: true, value: num };
}

// ==================== AUTH ====================

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username dan password diperlukan',
      });
    }

    const [rows] = await pool.query(
      'SELECT * FROM admin WHERE username = ?',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Username atau password salah',
      });
    }

    const admin = rows[0];
    const match = await bcrypt.compare(password, admin.password_hash);

    if (!match) {
      return res.status(401).json({
        success: false,
        message: 'Username atau password salah',
      });
    }

    const token = jwt.sign(
      { admin_id: admin.admin_id, username: admin.username },
      JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    res.json({
      success: true,
      message: 'Login berhasil',
      data: {
        token,
        admin_id: admin.admin_id,
        username: admin.username,
      },
    });
  } catch (err) {
    console.error('[LOGIN ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
});

// ==================== CATEGORIES ====================

app.get('/api/categories', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM category ORDER BY nama_kategori ASC'
    );

    res.json({
      success: true,
      data: rows,
      message: 'Kategori berhasil dimuat',
    });
  } catch (err) {
    console.error('[GET CATEGORIES ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal memuat kategori',
    });
  }
});

app.post('/api/categories', authenticateToken, async (req, res) => {
  try {
    const { nama_kategori } = req.body;

    if (!nama_kategori || !nama_kategori.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama kategori diperlukan',
      });
    }

    const [result] = await pool.query(
      'INSERT INTO category (nama_kategori) VALUES (?)',
      [nama_kategori.trim()]
    );

    const [newRows] = await pool.query(
      'SELECT * FROM category WHERE category_id = ?',
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      data: newRows[0],
      message: 'Kategori berhasil ditambahkan',
    });
  } catch (err) {
    console.error('[POST CATEGORY ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal menambahkan kategori',
    });
  }
});

app.put('/api/categories/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_kategori } = req.body;

    if (!nama_kategori || !nama_kategori.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama kategori diperlukan',
      });
    }

    const [result] = await pool.query(
      'UPDATE category SET nama_kategori = ?, updated_at = CURRENT_TIMESTAMP WHERE category_id = ?',
      [nama_kategori.trim(), id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan',
      });
    }

    const [rows] = await pool.query(
      'SELECT * FROM category WHERE category_id = ?',
      [id]
    );

    res.json({
      success: true,
      data: rows[0],
      message: 'Kategori berhasil diupdate',
    });
  } catch (err) {
    console.error('[PUT CATEGORY ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal update kategori',
    });
  }
});

app.delete('/api/categories/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const [productRows] = await pool.query(
      'SELECT COUNT(*) AS cnt FROM product WHERE category_id = ?',
      [id]
    );

    if (productRows[0].cnt > 0) {
      return res.status(400).json({
        success: false,
        message: 'Kategori tidak dapat dihapus karena masih digunakan oleh produk',
      });
    }

    const [result] = await pool.query(
      'DELETE FROM category WHERE category_id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan',
      });
    }

    res.json({
      success: true,
      message: 'Kategori berhasil dihapus',
    });
  } catch (err) {
    console.error('[DELETE CATEGORY ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal menghapus kategori',
    });
  }
});

// ==================== UPLOAD STATIC ====================

// Sajikan foto lama dari folder lokal hanya jika folder memang tersedia.
if (fs.existsSync(UPLOAD_DIR)) {
  app.use('/uploads', express.static(UPLOAD_DIR));
}

// ==================== PRODUCTS ====================

app.get('/api/products', async (req, res) => {
  try {
    let query = `
      SELECT p.*, c.nama_kategori
      FROM product p
      LEFT JOIN category c ON p.category_id = c.category_id
      WHERE 1=1
    `;

    const params = [];

    if (req.query.category) {
      query += ' AND p.category_id = ?';
      params.push(req.query.category);
    }

    if (req.query.search) {
      query += ' AND p.nama_produk LIKE ?';
      params.push('%' + req.query.search + '%');
    }

    if (req.query.status) {
      query += ' AND p.status = ?';
      params.push(req.query.status);
    }

    query += ' ORDER BY p.created_at DESC';

    const [rows] = await pool.query(query, params);

    const products = rows.map((p) => ({
      product_id: p.product_id,
      category_id: p.category_id,
      nama_produk: p.nama_produk,
      slug: generateSlug(p.nama_produk),
      target: p.target,
      deskripsi: p.deskripsi,
      kondisi: p.kondisi,
      foto: p.foto,
      ukuran: p.ukuran,
      warna: p.warna,
      harga: Number(p.harga),
      stok: p.stok,
      status: p.status,
      status_label: dbStatusToAdmin(p.status),
      available: p.status === 'aktif' && p.stok > 0,
      category: p.nama_kategori,
      created_at: p.created_at,
      updated_at: p.updated_at,
    }));

    res.json({
      success: true,
      data: products,
      message: 'Produk berhasil dimuat',
    });
  } catch (err) {
    console.error('[GET PRODUCTS ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal memuat produk',
    });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      `SELECT p.*, c.nama_kategori
       FROM product p
       LEFT JOIN category c ON p.category_id = c.category_id
       WHERE p.product_id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Produk tidak ditemukan',
      });
    }

    const p = rows[0];

    const product = {
      product_id: p.product_id,
      category_id: p.category_id,
      nama_produk: p.nama_produk,
      slug: generateSlug(p.nama_produk),
      target: p.target,
      deskripsi: p.deskripsi,
      kondisi: p.kondisi,
      foto: p.foto,
      ukuran: p.ukuran,
      warna: p.warna,
      harga: Number(p.harga),
      stok: p.stok,
      status: p.status,
      status_label: dbStatusToAdmin(p.status),
      available: p.status === 'aktif' && p.stok > 0,
      category: p.nama_kategori,
      created_at: p.created_at,
      updated_at: p.updated_at,
    };

    res.json({
      success: true,
      data: product,
      message: 'Produk ditemukan',
    });
  } catch (err) {
    console.error('[GET PRODUCT ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal memuat produk',
    });
  }
});

// ==================== ADD PRODUCT ====================

app.post('/api/products', authenticateToken, upload.single('foto'), async (req, res) => {
  try {
    const {
      nama_produk,
      category_id,
      target,
      deskripsi,
      kondisi,
      ukuran,
      warna,
      harga,
      stok,
      status,
    } = req.body;

    if (!nama_produk || !nama_produk.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama produk diperlukan',
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Foto produk wajib diunggah',
      });
    }

    const fotoPath = await uploadToCloudinary(req.file.buffer, req.file.originalname);
    const dbStatus = adminStatusToDb(status);

    const hargaValid = validateHarga(harga);
    if (!hargaValid.valid) {
      return res.status(400).json({
        success: false,
        message: hargaValid.message,
      });
    }

    const stokValid = validateStok(stok);
    if (!stokValid.valid) {
      return res.status(400).json({
        success: false,
        message: stokValid.message,
      });
    }

    const [result] = await pool.query(
      `INSERT INTO product
       (category_id, nama_produk, target, deskripsi, kondisi, foto, ukuran, warna, harga, stok, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        category_id || null,
        nama_produk.trim(),
        target || null,
        deskripsi || null,
        kondisi || null,
        fotoPath,
        ukuran || null,
        warna || null,
        hargaValid.value,
        stokValid.value,
        dbStatus,
      ]
    );

    const [newRows] = await pool.query(
      `SELECT p.*, c.nama_kategori
       FROM product p
       LEFT JOIN category c ON p.category_id = c.category_id
       WHERE p.product_id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      data: newRows[0],
      message: 'Produk berhasil ditambahkan',
    });
  } catch (err) {
    console.error('[POST PRODUCT ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal menambahkan produk',
    });
  }
});

// ==================== UPDATE PRODUCT ====================

app.put('/api/products/:id', authenticateToken, upload.single('foto'), async (req, res) => {
  try {
    const { id } = req.params;

    const [existingRows] = await pool.query(
      'SELECT * FROM product WHERE product_id = ?',
      [id]
    );

    if (existingRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Produk tidak ditemukan',
      });
    }

    const existing = existingRows[0];

    const {
      nama_produk,
      category_id,
      target,
      deskripsi,
      kondisi,
      ukuran,
      warna,
      harga,
      stok,
      status,
    } = req.body;

    const mergedStatus = status !== undefined
      ? adminStatusToDb(status)
      : existing.status;

    const fotoPath = req.file
      ? await uploadToCloudinary(req.file.buffer, req.file.originalname)
      : existing.foto;

    let hargaFinal = existing.harga;
    if (harga !== undefined) {
      const hargaValid = validateHarga(harga);
      if (!hargaValid.valid) {
        return res.status(400).json({
          success: false,
          message: hargaValid.message,
        });
      }
      hargaFinal = hargaValid.value;
    }

    let stokFinal = existing.stok;
    if (stok !== undefined) {
      const stokValid = validateStok(stok);
      if (!stokValid.valid) {
        return res.status(400).json({
          success: false,
          message: stokValid.message,
        });
      }
      stokFinal = stokValid.value;
    }

    await pool.query(
      `UPDATE product SET
        category_id = ?,
        nama_produk = ?,
        target = ?,
        deskripsi = ?,
        kondisi = ?,
        foto = ?,
        ukuran = ?,
        warna = ?,
        harga = ?,
        stok = ?,
        status = ?,
        updated_at = CURRENT_TIMESTAMP
       WHERE product_id = ?`,
      [
        category_id !== undefined ? (category_id || null) : existing.category_id,
        nama_produk !== undefined
          ? (nama_produk ? nama_produk.trim() : existing.nama_produk)
          : existing.nama_produk,
        target !== undefined ? (target || null) : existing.target,
        deskripsi !== undefined ? (deskripsi || null) : existing.deskripsi,
        kondisi !== undefined ? (kondisi || null) : existing.kondisi,
        fotoPath,
        ukuran !== undefined ? (ukuran || null) : existing.ukuran,
        warna !== undefined ? (warna || null) : existing.warna,
        hargaFinal,
        stokFinal,
        mergedStatus,
        id,
      ]
    );

    const [rows] = await pool.query(
      `SELECT p.*, c.nama_kategori
       FROM product p
       LEFT JOIN category c ON p.category_id = c.category_id
       WHERE p.product_id = ?`,
      [id]
    );

    res.json({
      success: true,
      data: rows[0],
      message: 'Produk berhasil diupdate',
    });
  } catch (err) {
    console.error('[PUT PRODUCT ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal update produk',
    });
  }
});

// ==================== DELETE PRODUCT ====================

app.delete('/api/products/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM product WHERE product_id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Produk tidak ditemukan',
      });
    }

    res.json({
      success: true,
      message: 'Produk berhasil dihapus',
    });
  } catch (err) {
    console.error('[DELETE PRODUCT ERROR]', err);
    res.status(500).json({
      success: false,
      message: 'Gagal menghapus produk',
    });
  }
});

// ==================== START SERVER ====================

testConnection()
  .then(() => {
    app.listen(PORT, () => {
      console.log('[SERVER] Backend berjalan di http://localhost:' + PORT);
    });
  })
  .catch((err) => {
    console.error('[SERVER] Gagal terhubung ke database:', err);
    process.exit(1);
  });
