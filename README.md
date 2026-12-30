# ARCHIVE/01

Platform toko preloved (vintage) berbasis tiga aplikasi terintegrasi:

- **Backend** — Node.js/Express + MySQL/MariaDB (API, autentikasi admin, kategori, produk, upload foto).
- **Admin** — React + Vite (panel administrasi: login, kategori, produk).
- **Customer** — Next.js (katalog publik, detail produk, kategori dinamis).

Semua aplikasi saling terintegrasi: Customer/Admin membaca data kategori dan produk dari Backend API. Port default: **Customer 3000**, **Admin 3001**, **Backend 4000**.

---

## Struktur Folder

```
.
├── .gitignore
├── README.md
├── schema.sql
├── Backend/
│   ├── .env.example
│   ├── db.js
│   ├── server.js
│   ├── setup-admin.js
│   ├── middleware/
│   ├── package.json
│   └── (lokasi .env asli, uploads/, logs — tidak di-commit)
├── Admin/
│   ├── .env.example
│   ├── index.html
│   ├── src/
│   ├── public/
│   └── (lokasi .env asli, design/, node_modules, dist — tidak di-commit)
└── Customer/
    ├── .env.example
    ├── app/
    ├── components/
    ├── lib/
    ├── public/ (tidak ada)
    └── (lokasi .env asli, .next/ — tidak di-commit)
```

---

## Teknologi

- Backend: Node.js, Express, mysql2, bcryptjs, jsonwebtoken, multer, cors, dotenv
- Admin: React, Vite, TypeScript
- Customer: Next.js (App Router), TypeScript, Tailwind CSS

---

## Persiapan Instalasi

1. **Prereqs**: Node.js (>= 18), npm, MariaDB/MySQL 10.4.32 (untuk database).
2. **Clone / akses project** di lokal Anda.
3. **Instalasi dependensi**:

   ```bash
   # Backend
   cd Backend && npm install

   # Admin
   cd Admin && npm install

   # Customer
   cd Customer && npm install
   ```

4. **Database**: buat database `archive01` melalui phpMyAdmin atau command:

   ```sql
   CREATE DATABASE IF NOT EXISTS archive01
     CHARACTER SET utf8mb4
     COLLATE utf8mb4_unicode_ci;
   ```

5. **Import schema** (struktur tabel): buka `schema.sql` dan jalankan di phpMyAdmin (SQL → perintah), atau gunakan:

   ```bash
   mysql -u root -p < schema.sql
   ```

   Schema tidak menyertakan data sensitif (tidak ada hash password admin). Seed data non-sensitif (kategori, produk) tersedia di `schema.sql`.

---

## Konfigurasi Environment

Setiap aplikasi punya `.env.example`. Salin ke `.env` dan isi nilai asli (tidak di-commit).

### Backend (`Backend/.env.example`)

```
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=archive01
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=24h
WHATSAPP_NUMBER=628xxxxxxxxxx
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

### Customer (`Customer/.env.example`)

```
NEXT_PUBLIC_API_BASE=http://localhost:4000
NEXT_PUBLIC_WHATSAPP_NUMBER=628xxxxxxxxxx
```

### Admin (`Admin/.env.example`)

```
VITE_API_BASE=http://localhost:4000
```

**Catatan keamanan**: nomor WhatsApp asli, password, dan JWT secret hanya disimpan di `.env` lokal, tidak di repository.

---

## Menjalankan Database dan Admin Pertama

1. Pastikan `Backend/.env` diisi (gunakan nilai dari `.env.example`).
2. Jalankan skrip setup admin CLI untuk membuat admin pertama (password dimasukkan via terminal, disimpan sebagai bcrypt hash):

   ```bash
   cd Backend
   node setup-admin.js
   ```

   - Username dan password akan diminta via prompt.
   - Tidak ada kredensial hardcoded di source code.

---

## Menjalankan Aplikasi (Development)

Dengan terminal terbuka:

1. **Backend** (dari folder `Backend`):

   ```bash
   npm start
   ```

   Atau `node server.js`.

2. **Admin** (dari folder `Admin`):

   ```bash
   npm run dev
   ```

   Dev server berjalan di port **3001**.

3. **Customer** (dari folder `Customer`):

   ```bash
   npm run dev
   ```

   Dev server berjalan di port **3000**.

Setelah semua berjalan, akses:
- Admin: `http://localhost:3001`
- Customer: `http://localhost:3000`
- Backend API: `http://localhost:4000`

---

## Cara Membuat Database via phpMyAdmin

1. Buka phpMyAdmin.
2. Buat database `archive01` (utf8mb4).
3. Pilih database `archive01`.
4. Tab SQL → paste isi `schema.sql` → Jalankan.
5. Untuk membuat admin pertama, jalankan `node setup-admin.js` dari folder `Backend` (butuh `.env` yang sudah diisi).

---

## Deployment

Untuk deployment, set variabel environment production:

- Backend: `PORT`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `WHATSAPP_NUMBER`, `CORS_ORIGIN`.
- Customer: `NEXT_PUBLIC_API_BASE` (URL backend production), `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- Admin: `VITE_API_BASE` (URL backend production).

Pastikan CORS di Backend mencakup domain frontend production. Konfigurasi gambar produk memerlukan penyimpanan persisten untuk `uploads/` (atau object storage), karena file lokal tidak ikut berpindah ke server deployment.

---

## Keamanan di Repository

File berikut **tidak di-commit** (dikkecualikan dari GitHub) dan tetap ada di laptop:

- Semua file `Admin/design/` dan `Customer/design/` (desain Stitch, HTML, screenshot, prompt).
- `home.html`, `home2.html`, `pdp.html` (hasil export).
- `Backend/.env` dan seluruh file environment asli.
- `Backend/uploads/` (foto produk lokal).
- File log, PID, response JSON, cache build (`.next/`, `dist/`), dan artefak lokal.
- Database lokal `archive01` (tidak di-commit, tidak diubah).

Tidak ada kredensial, password, hash, nomor WhatsApp asli, atau data pribadi di repository.