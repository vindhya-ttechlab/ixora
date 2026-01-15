import { api } from "@/src/lib/http/api";
import { LoginApiResponse, LoginRequest, LoginResponse } from "@/src/schema/api/loginuser";


export const loginUser = async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginApiResponse>("/users/login", credentials);
    return response.data.DATA;
};
