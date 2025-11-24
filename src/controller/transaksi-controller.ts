import { TransaksiService } from "../service/transaksi-sercice";

export class TransaksiController {
    static async createTransaksi(req: any, res: any) {
        try {
            const request = req.body;
            await TransaksiService.createTransaksi(request);
            res.status(201).json({ message: "Transaksi berhasil dibuat" });
        } catch (error: any) {
            res.status(error.statusCode || 500).json({ error: error.message });
        }
    }

    static async getLaporanTransaksi(req: any, res: any) {
        try {
            const laporan = await TransaksiService.getLaporanTransaksi();
            res.status(200).json(laporan);
        } catch (error: any) {
            res.status(error.statusCode || 500).json({ error: error.message });
        }
    }
}