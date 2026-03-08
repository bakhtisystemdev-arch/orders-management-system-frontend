// src/pages/OrderDetails.tsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";

interface OrderItem {
    id: string;
    productName: string;
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    status: string;
    totalAmount: number;
    createdAt: string;
    customer: {
        id: string;
        name: string;
        email: string;
        phone?: string;
    };
    items: OrderItem[];
}

export default function OrderDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showDelete, setShowDelete] = useState(false);
    const [deleting, setDeleting] = useState(false);

    /* ================= FETCH ================= */

    const fetchOrder = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await api.get(`/orders/${id}`);
            setOrder({
                ...res.data.order,
                items: res.data.items,
            });
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Failed to load order"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchOrder();
    }, [id]);

    /* ================= DELETE ================= */

    const handleDelete = async () => {
        try {
            setDeleting(true);

            await api.delete(`/orders/${id}`);

            toast.success("Order deleted successfully");
            navigate("/orders");
        } catch {
            toast.error("Failed to delete order");
        } finally {
            setDeleting(false);
            setShowDelete(false);
        }
    };

    const formatDZD = (amount: number) =>
        new Intl.NumberFormat("fr-DZ", {
            style: "currency",
            currency: "DZD",
        }).format(amount);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center
            text-white bg-black text-sm md:text-base">
                Loading order...
            </div>
        );
    }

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

                <div className="flex flex-col sm:flex-row
                justify-between items-start sm:items-center
                gap-4 mb-6 md:mb-8">

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate(-1)}
                            className="p-2 rounded-xl
                            bg-white/10 hover:bg-white/20 transition"
                        >
                            <ArrowLeft size={18} />
                        </button>

                        <h1 className="text-2xl md:text-3xl
                        font-bold text-white">
                            Order Details
                        </h1>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex flex-col sm:flex-row
                    gap-3 w-full sm:w-auto">

                        <button
                            onClick={() =>
                                navigate(`/orders/edit/${id}`)
                            }
                            className="flex items-center
                            justify-center gap-2 px-4 py-2
                            rounded-xl bg-indigo-600
                            hover:bg-indigo-700 text-white
                            transition w-full sm:w-auto"
                        >
                            <Edit size={16} />
                            Edit
                        </button>

                        <button
                            onClick={() => setShowDelete(true)}
                            className="flex items-center
                            justify-center gap-2 px-4 py-2
                            rounded-xl bg-red-500/10
                            border border-red-500/40
                            text-red-400 hover:bg-red-500
                            hover:text-white transition
                            w-full sm:w-auto"
                        >
                            <Trash2 size={16} />
                            Delete
                        </button>

                    </div>

                </div>

                {/* ================= ERROR ================= */}

                {error && (
                    <div className="bg-red-500/10 border
                    border-red-500/30 text-red-400
                    p-3 md:p-4 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                {/* ================= CONTENT ================= */}

                {order && (
                    <div className="space-y-8">

                        {/* ===== INFO CARDS ===== */}

                        <div className="grid grid-cols-1
                        md:grid-cols-3 gap-4 md:gap-6">

                            <InfoCard
                                title="Customer"
                                value={order.customer.name}
                                sub={order.customer.email}
                            />

                            <InfoCard
                                title="Order Status"
                                value={
                                    <StatusBadge
                                        status={order.status}
                                    />
                                }
                            />

                            <InfoCard
                                title="Total Amount"
                                value={formatDZD(
                                    order.totalAmount
                                )}
                            />

                        </div>

                        {/* ===== ITEMS TABLE ===== */}

                        <div>
                            <h2 className="text-lg md:text-xl
                            font-semibold text-white mb-4">
                                Order Items
                            </h2>

                            <div className="overflow-x-auto">
                                <table className="w-full
                                text-xs md:text-sm
                                text-zinc-300 min-w-[600px]">

                                    <thead className="border-b
                                    border-white/10">
                                    <tr>
                                        <th className="px-4 py-3 text-left">
                                            Product
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            Quantity
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            Price
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            Subtotal
                                        </th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {order.items.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="border-b
                                                border-white/5
                                                hover:bg-white/5
                                                transition"
                                        >
                                            <td className="px-4 py-3 text-white">
                                                {item.productName}
                                            </td>

                                            <td className="px-4 py-3">
                                                {item.quantity}
                                            </td>

                                            <td className="px-4 py-3">
                                                {formatDZD(item.price)}
                                            </td>

                                            <td className="px-4 py-3
                                                font-semibold
                                                text-indigo-400">
                                                {formatDZD(
                                                    item.price *
                                                    item.quantity
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>

                                </table>
                            </div>
                        </div>

                    </div>
                )}

            </motion.div>

            {/* ================= DELETE MODAL ================= */}

            <AnimatePresence>
                {showDelete && (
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
                            p-6 md:p-8 w-full max-w-md"
                        >

                            <h2 className="text-lg md:text-xl
                            font-bold text-white mb-4">
                                Delete Order?
                            </h2>

                            <p className="text-zinc-400
                            text-xs md:text-sm mb-6">
                                This action cannot be undone.
                            </p>

                            <div className="flex flex-col sm:flex-row
                            justify-end gap-3">

                                <button
                                    onClick={() =>
                                        setShowDelete(false)
                                    }
                                    className="px-4 py-2 rounded-xl
                                    bg-white/5 hover:bg-white/10
                                    text-white w-full sm:w-auto"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="px-4 py-2 rounded-xl
                                    bg-red-600 hover:bg-red-700
                                    text-white disabled:opacity-50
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

/* ================= COMPONENTS ================= */

function InfoCard({ title, value, sub }: any) {
    return (
        <div className="bg-white/5 backdrop-blur-xl
        rounded-2xl p-4 md:p-6 shadow-lg">

            <p className="text-zinc-400 text-xs md:text-sm mb-2">
                {title}
            </p>

            <div className="text-base md:text-lg
            font-semibold text-white">
                {value}
            </div>

            {sub && (
                <p className="text-xs text-zinc-500 mt-1">
                    {sub}
                </p>
            )}
        </div>
    );
}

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
        <span
            className={`px-3 py-1 rounded-full 
            text-xs font-semibold ${style()}`}
        >
            {status.toUpperCase()}
        </span>
    );
}