// src/pages/OrdersList.tsx

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { RefreshCcw, Eye, Trash2, Edit } from "lucide-react";

interface Order {
    id: string;
    customer: { name: string };
    status: string;
    totalAmount: number;
    createdAt: string;
}

export default function OrdersList() {
    const navigate = useNavigate();

    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [search, setSearch] = useState("");
    const [total, setTotal] = useState(0);

    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    /* ================= FETCH ================= */

    const fetchOrders = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await api.get("/orders", {
                params: {
                    page,
                    limit,
                    search: search || undefined,
                },
            });

            setOrders(res.data.data);
            setTotal(res.data.total);
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Failed to fetch orders"
            );
        } finally {
            setLoading(false);
        }
    }, [page, limit, search]);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    /* ================= DELETE ================= */

    const handleDelete = async () => {
        if (!deleteId) return;

        try {
            setDeleting(true);

            await api.delete(`/orders/${deleteId}`);

            toast.success("Order deleted");
            setOrders(prev =>
                prev.filter(o => o.id !== deleteId)
            );
        } catch {
            toast.error("Delete failed");
        } finally {
            setDeleting(false);
            setDeleteId(null);
        }
    };

    const formatDZD = (amount: number) =>
        new Intl.NumberFormat("fr-DZ", {
            style: "currency",
            currency: "DZD",
        }).format(amount);

    const totalPages = Math.ceil(total / limit);

    return (
        <div className="min-h-screen
        bg-gradient-to-br from-black via-zinc-950 to-indigo-950
        p-4 md:p-8">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="backdrop-blur-3xl bg-white/5
                rounded-3xl p-6 md:p-8 shadow-2xl"
            >

                {/* ================= HEADER ================= */}

                <div className="flex flex-col md:flex-row
                justify-between items-start md:items-center
                gap-4 mb-6 md:mb-8">

                    <div>
                        <h1 className="text-2xl md:text-3xl
                        font-bold text-white">
                            Orders
                        </h1>

                        <p className="text-zinc-400 text-xs md:text-sm mt-1">
                            Manage all customer orders
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row
                    gap-3 w-full md:w-auto">

                        <input
                            type="text"
                            placeholder="Search orders..."
                            value={search}
                            onChange={(e) => {
                                setPage(1);
                                setSearch(e.target.value);
                            }}
                            className="px-4 py-2 rounded-xl
                            bg-white/10 text-white
                            focus:outline-none
                            focus:ring-2
                            focus:ring-indigo-500
                            w-full"
                        />

                        <button
                            onClick={fetchOrders}
                            className="flex items-center
                            justify-center gap-2 px-4 py-2
                            rounded-xl bg-indigo-600
                            hover:bg-indigo-700 transition
                            text-white w-full sm:w-auto"
                        >
                            <RefreshCcw size={16} />
                            Refresh
                        </button>

                        <button
                            onClick={() =>
                                navigate("/orders/create")
                            }
                            className="px-4 py-2 rounded-xl
                            bg-indigo-600 hover:bg-indigo-700
                            transition text-white
                            w-full sm:w-auto"
                        >
                            + Add Order
                        </button>

                    </div>
                </div>

                {/* ================= STATES ================= */}

                {loading && (
                    <div className="text-center
                    text-zinc-400 py-10 text-sm">
                        Loading orders...
                    </div>
                )}

                {error && (
                    <div className="bg-red-500/10 border
                    border-red-500/30 text-red-400
                    p-3 md:p-4 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                {!loading &&
                    orders.length === 0 &&
                    !error && (
                        <div className="text-center
                        text-zinc-500 py-16 text-sm">
                            No orders found
                        </div>
                    )}

                {/* ================= TABLE ================= */}

                {orders.length > 0 && (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full
                            text-xs md:text-sm
                            text-zinc-300 min-w-[700px]">

                                <thead className="border-b
                                border-white/10">
                                <tr>
                                    <th className="px-4 py-4
                                        text-left">
                                        Order ID
                                    </th>

                                    <th className="px-4 py-4
                                        text-left">
                                        Customer
                                    </th>

                                    <th className="px-4 py-4
                                        text-left">
                                        Status
                                    </th>

                                    <th className="px-4 py-4
                                        text-left">
                                        Amount
                                    </th>

                                    <th className="px-4 py-4
                                        text-left">
                                        Date
                                    </th>

                                    <th className="px-4 py-4
                                        text-left">
                                        Actions
                                    </th>
                                </tr>
                                </thead>

                                <tbody>
                                {orders.map(order => (
                                    <motion.tr
                                        key={order.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="border-b
                                            border-white/5
                                            hover:bg-white/5 transition"
                                    >
                                        <td className="px-4 py-4
                                            text-white font-medium">
                                            #{order.id.slice(0, 6)}
                                        </td>

                                        <td className="px-4 py-4">
                                            {order.customer.name}
                                        </td>

                                        <td className="px-4 py-4">
                                            <StatusBadge
                                                status={order.status}
                                            />
                                        </td>

                                        <td className="px-4 py-4
                                            font-semibold
                                            text-indigo-400">
                                            {formatDZD(order.totalAmount)}
                                        </td>

                                        <td className="px-4 py-4">
                                            {new Date(order.createdAt)
                                                .toLocaleDateString()}
                                        </td>

                                        <td className="px-4 py-4
                                            flex gap-3">

                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/orders/${order.id}`
                                                    )
                                                }
                                                className="text-indigo-400
                                                    hover:text-indigo-600"
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/orders/edit/${order.id}`
                                                    )
                                                }
                                                className="text-green-400
                                                    hover:text-green-600"
                                            >
                                                <Edit size={18} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    setDeleteId(order.id)
                                                }
                                                className="text-red-400
                                                    hover:text-red-600"
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </td>
                                    </motion.tr>
                                ))}
                                </tbody>

                            </table>
                        </div>

                        {/* ================= PAGINATION ================= */}

                        <div className="flex flex-col sm:flex-row
                        justify-between items-center
                        gap-4 mt-6">

                            <span className="text-xs md:text-sm
                            text-zinc-400">
                                Page {page} of {totalPages || 1}
                            </span>

                            <div className="flex gap-3">

                                <button
                                    disabled={page === 1}
                                    onClick={() =>
                                        setPage(p => p - 1)
                                    }
                                    className="px-3 py-1 rounded-lg
                                    bg-white/5
                                    disabled:opacity-40 text-xs"
                                >
                                    Prev
                                </button>

                                <button
                                    disabled={page >= totalPages}
                                    onClick={() =>
                                        setPage(p => p + 1)
                                    }
                                    className="px-3 py-1 rounded-lg
                                    bg-white/5
                                    disabled:opacity-40 text-xs"
                                >
                                    Next
                                </button>

                            </div>

                        </div>
                    </>
                )}

            </motion.div>

            {/* ================= DELETE MODAL ================= */}

            <AnimatePresence>
                {deleteId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70
                        backdrop-blur-sm flex items-center
                        justify-center z-50 p-4"
                    >

                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="bg-zinc-950 border
                            border-white/10 rounded-2xl
                            p-6 w-full max-w-md"
                        >

                            <h2 className="text-lg font-bold
                            text-white mb-4">
                                Delete Order?
                            </h2>

                            <p className="text-zinc-400
                            text-xs mb-6">
                                This action cannot be undone.
                            </p>

                            <div className="flex flex-col
                            sm:flex-row justify-end gap-3">

                                <button
                                    onClick={() =>
                                        setDeleteId(null)
                                    }
                                    className="px-4 py-2 rounded-xl
                                    bg-white/5 text-white
                                    w-full sm:w-auto"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="px-4 py-2 rounded-xl
                                    bg-red-600 text-white
                                    disabled:opacity-50
                                    w-full sm:w-auto"
                                >
                                    {deleting
                                        ? "Deleting..."
                                        : "Delete"}
                                </button>

                            </div>

                        </motion.div>

                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}

/* ================= STATUS BADGE ================= */

function StatusBadge({ status }: { status: string }) {

    const style = () => {
        switch (status) {
            case "paid":
                return "bg-green-500/20 text-green-400";
            case "pending":
                return "bg-yellow-500/20 text-yellow-400";
            case "cancelled":
                return "bg-red-500/20 text-red-400";
            default:
                return "bg-gray-500/20 text-gray-400";
        }
    };

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${style()}`}>
            {status.toUpperCase()}
        </span>
    );
}