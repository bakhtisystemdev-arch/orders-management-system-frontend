// src/api/order.api.ts

import api from "./axios";

/* =====================================================
   TYPES
===================================================== */

export interface OrderItem {
    productId: string;
    quantity: number;
    price: number;
}

export interface OrderPayload {
    customerId: string;
    items: OrderItem[];
    status?: "pending" | "paid" | "shipped" | "cancelled";
    notes?: string;
}

export interface Order extends OrderPayload {
    id: string;
    total: number;
    createdAt: string;
    updatedAt: string;
}

/* =====================================================
   QUERY PARAMS (Pagination + Filters)
===================================================== */

export interface OrderQueryParams {
    page?: number;
    limit?: number;
    status?: string;
    customerId?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
}

const buildQuery = (params?: OrderQueryParams) => {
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
   GET ORDERS
===================================================== */

export const getOrders = async (
    params?: OrderQueryParams
): Promise<{ data: Order[]; total: number }> => {
    const res = await api.get(`/orders${buildQuery(params)}`);

    return {
        data: res.data.data ?? res.data,
        total: res.data.total ?? res.data.length ?? 0,
    };
};

/* =====================================================
   GET ORDER BY ID
===================================================== */

export const getOrderById = async (id: string): Promise<Order> => {
    const res = await api.get(`/orders/${id}`);
    return res.data;
};

/* =====================================================
   CREATE ORDER
===================================================== */

export const createOrder = async (payload: OrderPayload): Promise<Order> => {
    const res = await api.post("/orders", payload);
    return res.data;
};

/* =====================================================
   UPDATE ORDER STATUS
===================================================== */

export const updateOrderStatus = async (
    id: string,
    status: OrderPayload["status"]
): Promise<Order> => {
    const res = await api.patch(`/orders/${id}/status`, { status });
    return res.data;
};

/* =====================================================
   DELETE ORDER
===================================================== */

export const deleteOrder = async (id: string): Promise<void> => {
    await api.delete(`/orders/${id}`);
};

/* =====================================================
   BULK DELETE
===================================================== */

export const bulkDeleteOrders = async (ids: string[]): Promise<void> => {
    await api.post("/orders/bulk-delete", { ids });
};
