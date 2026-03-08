// src/api/auth.ts

import api from "./axios";

/* =====================================================
   🔐 TYPES
===================================================== */

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

/* =====================================================
   🔑 LOGIN
===================================================== */

export const login = async (data: LoginPayload) => {
    const response = await api.post("/auth/login", data);

    const accessToken = response.data?.accessToken;

    if (accessToken) {
        // Store token for immediate authenticated requests
        localStorage.setItem("accessToken", accessToken);
    }

    return response.data;
};

/* =====================================================
   📝 REGISTER
===================================================== */

export const register = async (data: RegisterPayload) => {
    const response = await api.post("/auth/register", data);
    return response.data;
};

/* =====================================================
   🚪 LOGOUT
===================================================== */

export const logout = async () => {
    try {
        await api.post("/auth/logout");
    } catch (error) {
        console.error("Logout error:", error);
    }

    // Clear local auth state
    localStorage.removeItem("accessToken");

    // Redirect to login
    window.location.href = "/login";
};

/* =====================================================
   👤 GET CURRENT USER
===================================================== */

export const getMe = async () => {
    const response = await api.get("/auth/me");
    return response.data;
};