const pool = require('../config/connection');
import { exampleRequest } from '../model/barang-user-model';

export class BarangUserService {
    static async createExample(request: exampleRequest): Promise<void> {
        if (!request.username || !request.passwordHash || !request.email || !request.otpSecret || !request.namaBarang || request.hargaBarang == null || request.stokBarang == null) {
            const err: any = new Error("All fields are required");
            err.statusCode = 400;
            throw err;
        }
        const conn = await pool.getConnection();
        try {
            await conn.beginTransaction();
            const insertUserQuery = 'INSERT INTO users (username, password_hash, email, otp_secret) VALUES (?, ?, ?, ?)';
            const userValues = [request.username, request.passwordHash, request.email, request.otpSecret];
            const resultUser = await conn.query(insertUserQuery, userValues);
            const userId = resultUser.insertId;
            const insertBarangQuery = 'INSERT INTO barang (nama_barang, harga_barang, stok_barang) VALUES (?, ?, ?)';
            const barangValues = [request.namaBarang, request.hargaBarang, request.stokBarang];
            await conn.query(insertBarangQuery, barangValues);
            await conn.query('COMMIT');
        }catch (error) {
            await conn.query('ROLLBACK');
            const err: any = new Error("Database error");
            err.statusCode = 500;
            throw err;
        } finally {
            conn.release();
        }
    }
}