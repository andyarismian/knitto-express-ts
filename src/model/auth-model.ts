export type UserRequestLogin = {
    username: string;
    password: string;
};

export type UserRequestOtp = {
    email: string;
    otp: string;
};

export type UserResponse = {
    userId: string;
    token: string;
};