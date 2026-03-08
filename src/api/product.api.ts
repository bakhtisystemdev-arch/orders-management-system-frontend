// src/api/product.api.ts

import api from "./axios";

/* =====================================================
   TYPES
===================================================== */

export interface ProductPayload {
    name: string;
    price: number;
    stock: number;
    description?: string;
    category?: string;
    image?: string;
}

export interface Product extends ProductPayload {
    id: string;
    createdAt: string;
    updatedAt: string;
}

/* =====================================================
   QUERY PARAMS (Pagination + Filters)
===================================================== */

export interface ProductQueryParams {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    category?: string;
}

const buildQuery = (params?: ProductQueryParams) => {
    if (!params) return "";

    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            query.append(key, String(value));
        }
    });

    const qs = query.toString();
    return qs ? `?${qs}` : "";
};

/* =====================================================
   GET PRODUCTS
===================================================== */

export const getProducts = async (
    params?: ProductQueryParams
): Promise<{ data: Product[]; total: number }> => {
    const res = await api.get(`/products${buildQuery(params)}`);

    return {
        data: res.data.data ?? res.data,
        total: res.data.total ?? res.data.length ?? 0,
    };
};

/* =====================================================
   GET PRODUCT BY ID
===================================================== */

export const getProductById = async (id: string): Promise<Product> => {
    const res = await api.get(`/products/${id}`);
    return res.data;
};

/* =====================================================
   CREATE PRODUCT
===================================================== */

export const createProduct = async (
    payload: ProductPayload
): Promise<Product> => {
    const res = await api.post("/products", payload);
    return res.data;
};

/* =====================================================
   UPDATE PRODUCT
===================================================== */

export const updateProduct = async (
    id: string,
    payload: ProductPayload
): Promise<Product> => {
    const res = await api.put(`/products/${id}`, payload);
    return res.data;
};

/* =====================================================
   DELETE PRODUCT
===================================================== */

export const deleteProduct = async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
};

/* =====================================================
   BULK DELETE (Enterprise)
===================================================== */

export const bulkDeleteProducts = async (ids: string[]): Promise<void> => {
    await api.post("/products/bulk-delete", { ids });
};
