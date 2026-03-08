// src/api/customer.api.ts

import api from "./axios";

/* =====================================================
   TYPES
===================================================== */

export interface CustomerPayload {
    name: string;
    email: string;
    phone?: string;
    address?: string;
}

export interface Customer extends CustomerPayload {
    id: string;
    createdAt: string;
    updatedAt: string;
}

/* =====================================================
   QUERY TYPES (Pagination + Filters)
===================================================== */

export interface CustomerQueryParams {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

/* =====================================================
   HELPER: BUILD QUERY STRING
===================================================== */

const buildQuery = (params?: CustomerQueryParams) => {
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
   GET CUSTOMERS (PAGINATED + FILTERED)
===================================================== */

export const getCustomers = async (
    params?: CustomerQueryParams
): Promise<{ data: Customer[]; total: number }> => {
    const res = await api.get(`/customers${buildQuery(params)}`);

    return {
        data: res.data.data ?? res.data, // backend flexible support
        total: res.data.total ?? res.data.length ?? 0,
    };
};

/* =====================================================
   GET CUSTOMER BY ID
===================================================== */

export const getCustomerById = async (id: string): Promise<Customer> => {
    const res = await api.get(`/customers/${id}`);
    return res.data;
};

/* =====================================================
   CREATE CUSTOMER
===================================================== */

export const createCustomer = async (
    payload: CustomerPayload
): Promise<Customer> => {
    const res = await api.post("/customers", payload);
    return res.data;
};

/* =====================================================
   UPDATE CUSTOMER
===================================================== */

export const updateCustomer = async (
    id: string,
    payload: CustomerPayload
): Promise<Customer> => {
    const res = await api.put(`/customers/${id}`, payload);
    return res.data;
};

/* =====================================================
   DELETE CUSTOMER
===================================================== */

export const deleteCustomer = async (id: string): Promise<void> => {
    await api.delete(`/customers/${id}`);
};

/* =====================================================
   BULK DELETE (Enterprise Feature)
===================================================== */

export const bulkDeleteCustomers = async (ids: string[]): Promise<void> => {
    await api.post("/customers/bulk-delete", { ids });
};