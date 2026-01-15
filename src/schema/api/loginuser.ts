export interface LoginRequest {
    userName: string;
    password: string;
}

export interface LoginResponse {
    email: string;
    name: string;
    phoneNumber: string;
    token: string;
    userId: number;
    roles: string[];
    roleIds: number[];
    primaryRoleId: number;
    isFirstLogin: boolean;
}

export interface LoginApiResponse {
    DATA: LoginResponse;
    message: string;
}