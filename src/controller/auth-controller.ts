import { response } from 'express';
import { UserRequestLogin,  UserRequestOtp, UserResponse} from '../model/auth-model';
import { AuthService } from '../service/auth-service';

export class AuthController {
    static async login(req: any, res: any) {
        try {
            const request = req.body;
            const response = await AuthService.login(request);
            res.status(200).json(response);
        } catch (error: any) {
            res.status(error.statusCode || 400).json({ error: error.message });
        }
    }

    static async loginOtp(req: any, res: any) {
        try {
            const request = req.body;
            const response = await AuthService.loginOtp(request);
            res.status(200).json(response);
        } catch (error: any) {
            res.status(error.statusCode || 400).json({ error: error.message });
        }
    }
}