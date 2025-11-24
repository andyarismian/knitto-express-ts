import { UserRequestLogin,  UserRequestOtp, UserResponse} from '../model/auth-model';
const pool = require('../config/connection');

export class AuthService {
    static async login(request: UserRequestLogin): Promise<UserResponse> {
        if(request.username == null || request.password == null){
            const err: any = new Error("Username atau password tidak boleh kosong");
            err.statusCode = 400;
            throw err;
        }
        const [rows] = await pool.query('SELECT * FROM users WHERE username = ? AND password_hash = ?', [request.username, request.password]);
        if (!rows || rows.length === 0) {
            const err: any = new Error("Username atau password salah");
            err.statusCode = 401;
            throw err;
        }
        const response: UserResponse = {
            userId: rows[0].id,
            token: "fake-jwt-token"
        };
        return response;
    }

    static async loginOtp(request: UserRequestOtp): Promise<UserResponse> {
        if (request.email == null || request.otp == null) {
            const err: any = new Error("Email atau OTP tidak boleh kosong");
            err.statusCode = 400;
            throw err;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(request.email)) {
            const err: any = new Error("Invalid email format");
            err.statusCode = 400;
            throw err;
        }
        const[rows] = await pool.query('SELECT * FROM users WHERE email = ? AND otp_secret = ?', [request.email, request.otp]);
        if (!rows || rows.length === 0) {
            const err: any = new Error("Email atau OTP salah");
            err.statusCode = 401;
            throw err;
        }
        const response: UserResponse = {
            userId: rows[0].id,
            token: "fake-otp-jwt-token"
        };
        return response;
    }
}