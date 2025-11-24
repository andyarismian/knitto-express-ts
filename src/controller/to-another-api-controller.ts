import { toAnotherApiService } from "../service/to-another-api-service";

export class toAnotherApiController {
    static async getData(req: any, res: any) {
        try {
            const response = await toAnotherApiService.getData();
            res.status(200).json(response);
        } catch (error: any) {
            res.status(500).json({ error: "Failed to fetch data from external API" });
        }
    }
}