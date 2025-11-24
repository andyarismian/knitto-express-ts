import { BarangUserService } from "../service/barang-user-service";

export class BarangUserController {
    static async createExample(req: any, res: any): Promise<void> {
        try {
            const requestBody = req.body;
            await BarangUserService.createExample(requestBody);
            res.status(201).json({ message: "contoh 2 query" });
        } catch (error) {
            const statusCode = (error as any)?.statusCode || 500;
            res.status(statusCode).json({ error: (error as Error).message || "Internal Server Error" });
        }
    }
}