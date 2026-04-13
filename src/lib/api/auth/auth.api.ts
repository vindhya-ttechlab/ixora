import { LoginApiResponse, LoginRequest, LoginResponse } from "@/src/types/api/auth.types";
import axios from "axios";


export const loginUser = async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await axios.post<LoginApiResponse>( process.env.NEXT_PUBLIC_API_BASE_URL + "/users/login", credentials);
    return response.data.DATA;
};
