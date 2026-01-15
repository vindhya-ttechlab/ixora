import axios from 'axios';
import { getAccessToken, removeAccessToken } from "../auth/token";

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

// Set up request interceptor to add token to all requests
api.interceptors.request.use((config) => {
    const token = getAccessToken();
    if(token) {
        // Ensure token doesn't have extra whitespace
        const cleanToken = token.trim();     
        config.headers.Authorization = `Bearer ${cleanToken}`;
    } else {
        console.error("❌ No token found for request to:", config.url);
        if (typeof window !== 'undefined') {
            console.error("LocalStorage keys:", Object.keys(localStorage));
        }
    }
    return config;
});

// Set up response interceptor to handle errors
api.interceptors.response.use(
    (res) => res,
    (error) => {
        const status = error.response?.status;
        const data = error.response?.data;
        
        console.error("API Error:", {
            status,
            url: error.config?.url,
            method: error.config?.method,
            data,
            headers: error.config?.headers
        });
        
        if(status === 401){
            console.error("401 Unauthorized - Token invalid or expired");
            removeAccessToken();
            window.location.href = '/login';
        }
        if(status === 403){
            console.error("403 Forbidden - Possible causes:");
            console.error("1. Token not sent in request");
            console.error("2. Token invalid or expired");
            console.error("3. Token format incorrect");
            console.error("4. User lacks required permissions");
            console.error("Current token:", getAccessToken() ? "Exists" : "Missing");
        }
        return Promise.reject(error);
    }
);
