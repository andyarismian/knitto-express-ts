DROP TABLE IF EXISTS barang;

CREATE TABLE IF NOT EXISTS barang(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_barang VARCHAR(100),
    harga_barang INT,
    stok_barang INT
);

INSERT INTO barang (nama_barang, harga_barang, stok_barang) VALUES
('Pensil', 5000, 100),
('Buku Tulis', 15000, 200),
('Penghapus', 3000, 150);