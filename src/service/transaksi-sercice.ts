const pool = require('../config/connection');
import { TransaksiRequest, TransaksiLaporan, laporanPerUSer, laporanPerbarang } from "../model/transaksi-model";

export class TransaksiService {
    static async createTransaksi(request: TransaksiRequest): Promise<void> {
        if (request.idUser == null || request.idBarang == null || request.jumlah == null || request.total == null) {
            const err: any = new Error("Terdapat field yang kosong");
            err.statusCode = 400;
            throw err;
        }
        const conn = await pool.getConnection();
        try {
            await conn.beginTransaction();
            // Lock the row for update to prevent race condition
            const [rows] = await conn.query('SELECT inc FROM transaksi_increament WHERE id = 1 FOR UPDATE');
            let runningNumber = 1;
            if (rows.length > 0) {
                runningNumber = rows[0].inc + 1;
                await conn.query('UPDATE transaksi_increament SET inc = ? WHERE id = 1', [runningNumber]);
            } else {
                await conn.query('INSERT INTO transaksi_increament (id, inc) VALUES (1, 1)');
            }
            // Generate unique code: TRX + running number padded
            const kodeTransaksi = `TRX${String(runningNumber).padStart(3, '0')}`;
            await conn.query(
                'INSERT INTO transaksi (id, id_user, id_barang, jumlah_barang, total) VALUES (?, ?, ?, ?, ?)',
                [kodeTransaksi, request.idUser, request.idBarang, request.jumlah, request.total]
            );
            await conn.commit();
        } catch (error) {
            await conn.rollback();
            console.log(error);
            const err: any = new Error("Gagal membuat transaksi");
            err.statusCode = 500;
            throw err;
        } finally {
            conn.release();
        }
    }

    static async getLaporanTransaksi(): Promise<TransaksiLaporan> {
        const userTransaksi = await pool.query(`
                SELECT u.username, COUNT(u.username) AS total_transaksi, SUM(t.jumlah_barang) AS total_barang, SUM(t.total) AS total_pendapatan FROM users u 
                LEFT JOIN transaksi t ON t.id_user = u.id
                GROUP BY u.username
                ORDER BY total_transaksi DESC
            `);

        let namaUser;
        if (!userTransaksi || userTransaksi[0].length === 0) {
            namaUser = "N/A";
        }else{
            namaUser = userTransaksi[0][0]?.username;
        }

        let laporanPerUser: Array<laporanPerUSer> = [];
        for (const row of userTransaksi[0]) {
            laporanPerUser.push({
                userName: row.username,
                totalTransaksi: row.total_transaksi,
                totalBarangTerbeli: row.total_barang,
                totalPendapatan: row.total_pendapatan
            });
        }

        const BarangTerjual = await pool.query(`
                SELECT b.nama_barang, SUM(t.jumlah_barang) AS total_terjual, SUM(t.total) AS total_harga FROM barang b
                LEFT JOIN transaksi t ON t.id_barang = b.id
                GROUP BY b.nama_barang
                ORDER BY total_terjual DESC
            `);

        let namaBarang;
        if (!BarangTerjual || BarangTerjual[0].length === 0) {
            namaBarang = "N/A";
        }else{
            namaBarang = BarangTerjual[0][0]?.nama_barang;
        }

        let laporanPerbarang: Array<laporanPerbarang> = [];
        for (const row of BarangTerjual[0]) {
            laporanPerbarang.push({
                namaBarang: row.nama_barang,
                totalTerjual: row.total_terjual,
                totalPendapatan: row.total_harga
            });
        }

        const laporan: TransaksiLaporan = {
            userTransaksiTerbanyak: namaUser,
            BarangTerjualTerbanyak: namaBarang,
            totalPendapatan: 0,
            laporanPerUSer: laporanPerUser,
            laporanPerbarang: laporanPerbarang
        };
        return laporan;
    }
    
}