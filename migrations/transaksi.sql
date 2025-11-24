DROP TABLE IF EXISTS transaksi;
DROP TABLE IF EXISTS transaksi_increament;
DROP TABLE IF EXISTS temp_transaksi;

CREATE TABLE IF NOT EXISTS transaksi(
    id VARCHAR(255) PRIMARY KEY,
    id_user INT,
    id_barang INT,
    jumlah_barang INT,
    total INT
);

CREATE TABLE IF NOT EXISTS transaksi_increament(
    id SERIAL PRIMARY KEY,
    inc INT
);

CREATE TABLE IF NOT EXISTS temp_transaksi(
    id VARCHAR(255) PRIMARY KEY,
    id_user INT,
    id_barang INT,
    jumlah_barang INT,
    total INT
);

INSERT INTO transaksi_increament (inc) VALUES
(10);

INSERT INTO transaksi (id, id_user, id_barang, jumlah_barang, total) VALUES
('TRX001', 1, 1, 2, 10000), 
('TRX002', 2, 2, 1, 15000), 
('TRX003', 1, 3, 3, 9000),  
('TRX004', 2, 1, 1, 5000),  
('TRX005', 1, 2, 2, 30000), 
('TRX006', 2, 3, 1, 3000),  
('TRX007', 1, 1, 4, 20000), 
('TRX008', 2, 2, 2, 30000), 
('TRX009', 1, 3, 1, 3000),  
('TRX010', 2, 1, 3, 15000); 