-- ============================================
-- ARCHIVE/01 — Database Schema (MariaDB/MySQL)
-- Target: MariaDB 10.4.32+ (dukungan CHECK constraint)
-- ============================================

CREATE DATABASE IF NOT EXISTS archive01
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE archive01;

-- --------------------------------------------
-- Tabel: admin
-- --------------------------------------------
-- Struktur tabel admin (tidak menyimpan kredensial asli di repository).
-- Buat admin pertama melalui skrip setup CLI (Backend/setup-admin.js).
-- --------------------------------------------
CREATE TABLE admin (
  admin_id INT NOT NULL AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (admin_id)
) ENGINE=InnoDB;

-- --------------------------------------------
-- Tabel: category
-- --------------------------------------------
CREATE TABLE category (
  category_id INT NOT NULL AUTO_INCREMENT,
  nama_kategori VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (category_id)
) ENGINE=InnoDB;

-- --------------------------------------------
-- Tabel: product
-- --------------------------------------------
CREATE TABLE product (
  product_id INT NOT NULL AUTO_INCREMENT,
  category_id INT NULL,
  nama_produk VARCHAR(255) NOT NULL,
  target ENUM('Women', 'Men', 'Unisex') NOT NULL,
  deskripsi TEXT NOT NULL,
  kondisi VARCHAR(100) NOT NULL,
  foto VARCHAR(500) NOT NULL,
  ukuran VARCHAR(50) NOT NULL,
  warna VARCHAR(50) NOT NULL,
  harga DECIMAL(12,2) NOT NULL CHECK (harga > 0),
  stok INT NOT NULL DEFAULT 0 CHECK (stok >= 0),
  status ENUM('aktif', 'tidak_aktif') NOT NULL DEFAULT 'aktif',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (product_id),
  CONSTRAINT fk_product_category
    FOREIGN KEY (category_id) REFERENCES category(category_id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

-- --------------------------------------------
-- Data awal (seed data non-sensitif)
-- --------------------------------------------

-- Kategori
INSERT INTO category (nama_kategori) VALUES
('Wanita'),
('Pria'),
('Unisex'),
('Aksesori');

-- Produk
INSERT INTO product (
  category_id, nama_produk, target, deskripsi, kondisi, foto,
  ukuran, warna, harga, stok, status
) VALUES
(3, 'Jaket Denim Preloved', 'Unisex', 'Jaket denim classic berwarna biru tua, kondisi prima.', 'Prima', '/uploads/jaket-denim.jpg', 'L', 'Biru Tua', 150000, 5, 'aktif'),
(1, 'Kemeja Flanel Wanita', 'Women', 'Kemeja flanel motif kotak-kotak, nyaman dipakai.', 'Baik', '/uploads/kemeja-flanel.jpg', 'M', 'Merah Hitam', 120000, 0, 'aktif'),
(2, 'Celana Chino Pria', 'Men', 'Celana chino katun, lincah untuk aktivitas sehari-hari.', 'Prima', '/uploads/celana-chino.jpg', '32', 'Hitam', 180000, 3, 'tidak_aktif'),
(4, 'Tas Ransel Kulit', 'Unisex', 'Tas ransel kulit sintetis dengan banyak kantong.', 'Baik', '/uploads/tas-ransel.jpg', 'Universal', 'Coklat', 250000, 10, 'aktif');