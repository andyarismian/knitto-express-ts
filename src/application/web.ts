
console.log('Web.ts loaded at', new Date());
import express from 'express';
import { AuthController } from '../controller/auth-controller';
import { toAnotherApiController } from '../controller/to-another-api-controller';
import { TransaksiController } from '../controller/transaksi-controller';
import { runScheduler } from '../jobs/transaksiBackup';
import { BarangUserController } from '../controller/barang-user-controller';

const app = express();
app.use(express.json());

runScheduler();

app.post('/api/login', AuthController.login);
app.post('/api/loginOtp', AuthController.loginOtp);

app.get('/api/toAnotherApi', toAnotherApiController.getData);

app.post('/api/transaksi', TransaksiController.createTransaksi);
app.get('/api/laporanTransaksi', TransaksiController.getLaporanTransaksi);

app.post('/api/insertBarangUser', BarangUserController.createExample);

// Use port from environment variable or default to 3000
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});