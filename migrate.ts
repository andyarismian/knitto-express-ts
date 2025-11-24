
import 'dotenv/config';
import fs from "fs";
import path from "path";
import mysql from "mysql2/promise";
import { log } from 'console';

// Konfigurasi database
const db = {
    host: process.env.DB_HOST || '',
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || ''
};

async function runMigrations() {
    const conn = await mysql.createConnection(db);

    // Buat tabel pencatat migrasi
    await conn.execute(`
        CREATE TABLE IF NOT EXISTS migrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255),
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `);

    if(process.env.ENV === 'development'){
        await conn.execute('DELETE FROM migrations');
    }
    const migrationsDir = path.join(__dirname, "migrations");
    const files = fs.readdirSync(migrationsDir).sort();

    for (const file of files) {
        console.log(`Running migration: ${file}`);
        const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
        const statements = sql.split(';').map(s => s.trim()).filter(s => s.length > 0);
        for (const stmt of statements) {
            await conn.execute(stmt);
        }
        console.log("done migrate (", file, ")");
        await conn.execute("INSERT INTO migrations (name) VALUES (?)", [file]);
    }

    await conn.end();
    console.log("All migrations executed.");
}

runMigrations().catch(err => {
    console.error("Migration error:", err);
    process.exit(1);
});
