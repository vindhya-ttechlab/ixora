import { getAccessToken, removeAccessToken } from "../auth/token";
import { api } from "./api";

api.interceptors.request.use((config) => {
    // if(config.headers?.requireAuth) {
        const token = getAccessToken();
        if(token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    // }
    return config;
});

api.interceptors.response.use(
    (res) => res,
    (error) => {
        if(error.response?.status === 401){
            removeAccessToken();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);