const pool = require('../config/connection');

export async function runScheduler() {
    setInterval(async () => {
        const conn = await pool.getConnection();
        try {
            await conn.beginTransaction();

            await conn.query(`
                INSERT IGNORE INTO temp_transaksi
                SELECT * FROM transaksi
            `);

            await conn.commit();
            console.log("Backup transaksi berhasil");
        } catch (error) {
            console.error("Backup error:", error);
            await conn.rollback();
        } finally {
            conn.release();
        }
    }, 60 * 1000); // setiap 1 menit
}
