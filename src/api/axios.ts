// src/api/axios.ts

import axios from "axios";
import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig} from "axios";
/* =====================================================
   🔥 CONFIG
===================================================== */

const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/* =====================================================
   🧠 Axios Instance
===================================================== */

const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true, // ✅ important for refresh token cookies
    headers: {
        "Content-Type": "application/json",
    },
});

/* =====================================================
   🔐 TOKEN REFRESH LOGIC
===================================================== */

let isRefreshing = false;
let failedQueue: Array<{
    resolve: (token: string | null) => void;
    reject: (error: any) => void;
}> = [];

/**
 * Process queued requests after refresh
 */
const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach((promise) => {
        if (error) {
            promise.reject(error);
        } else {
            promise.resolve(token);
        }
    });

    failedQueue = [];
};

/**
 * Refresh Access Token
 */
const refreshAccessToken = async (): Promise<string | null> => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/auth/refresh`,
            {},
            { withCredentials: true }
        );

        return response.data?.accessToken || null;
    } catch (error) {
        return null;
    }
};

/* =====================================================
   🔄 REQUEST INTERCEPTOR
===================================================== */

api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // If you store token in memory/localStorage
        const token = localStorage.getItem("accessToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

/* =====================================================
   🔄 RESPONSE INTERCEPTOR
===================================================== */

api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // ✅ If 401 → Try refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({
                        resolve: (token: string | null) => {

                            if (token) {

                                // Force update token before retry
                                originalRequest.headers = originalRequest.headers ?? {};
                                (originalRequest.headers as any).Authorization = `Bearer ${token}`;
                            }

                            // Important: Retry AFTER header update
                            resolve(api.request(originalRequest));
                        },
                        reject: (err) => reject(err),
                    });
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            const newAccessToken = await refreshAccessToken();

            if (newAccessToken) {
                localStorage.setItem("accessToken", newAccessToken);

                api.defaults.headers.common[
                    "Authorization"
                    ] = `Bearer ${newAccessToken}`;

                processQueue(null, newAccessToken);

                isRefreshing = false;

                return api(originalRequest);
            }

            processQueue(error, null);
            isRefreshing = false;

            // ❌ Refresh failed → Logout user
            localStorage.removeItem("accessToken");
            window.location.href = "/login";

            return Promise.reject(error);
        }

        return Promise.reject(error);
    }
);

/* =====================================================
   ✅ EXPORT
===================================================== */

export default api;