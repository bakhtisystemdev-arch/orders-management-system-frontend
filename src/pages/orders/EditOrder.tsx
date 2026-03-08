// src/pages/EditOrder.tsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { ArrowLeft, Save, Trash2 } from "lucide-react";

interface OrderItem {
    id: string;
    productId: string;
    productName: string;
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    status: string;
    totalAmount: number;
    items: OrderItem[];
}

export default function EditOrder() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /* ================= FETCH ORDER ================= */

    const fetchOrder = async () => {
        try {
            setLoading(true);

            const res = await api.get(`/orders/${id}`);
            setOrder(res.data);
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

    /* ================= UPDATE QUANTITY ================= */

    const updateQuantity = (
        itemId: string,
        quantity: number
    ) => {
        if (!order || quantity < 1) return;

        const updatedItems = order.items.map((item) =>
            item.id === itemId
                ? { ...item, quantity }
                : item
        );

        setOrder({ ...order, items: updatedItems });
    };

    /* ================= REMOVE ITEM ================= */

    const removeItem = (itemId: string) => {
        if (!order) return;

        const filtered = order.items.filter(
            (item) => item.id !== itemId
        );

        setOrder({ ...order, items: filtered });
        toast.success("Item removed");
    };

    /* ================= SAVE ORDER ================= */

    const handleSave = async () => {
        if (!order) return;

        try {
            setSaving(true);

            await api.put(`/orders/${id}`, {
                status: order.status,
                items: order.items.map((item) => ({
                    id: item.id,
                    quantity: item.quantity,
                })),
            });

            toast.success("Order updated successfully");
            navigate(`/orders/${id}`);
        } catch (err: any) {
            toast.error(
                err?.response?.data?.message ||
                "Update failed"
            );
        } finally {
            setSaving(false);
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
                items-start sm:items-center gap-4 mb-6">

                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 rounded-xl
                        bg-white/10 hover:bg-white/20
                        transition"
                    >
                        <ArrowLeft size={18} />
                    </button>

                    <h1 className="text-2xl md:text-3xl
                    font-bold text-white">
                        Edit Order
                    </h1>
                </div>

                {/* ================= ERROR ================= */}

                {error && (
                    <div className="bg-red-500/10 border
                    border-red-500/30 text-red-400
                    p-3 md:p-4 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                {order && (
                    <div className="space-y-6 md:space-y-8">

                        {/* ================= STATUS ================= */}

                        <div className="bg-white/5
                        rounded-2xl p-4 md:p-6">

                            <h2 className="text-base md:text-lg
                            font-semibold text-white mb-4">
                                Order Status
                            </h2>

                            <select
                                value={order.status}
                                onChange={(e) =>
                                    setOrder({
                                        ...order,
                                        status: e.target.value,
                                    })
                                }
                                className="w-full sm:w-auto
                                bg-black/40 border border-white/10
                                rounded-xl p-3 text-white
                                focus:outline-none
                                focus:ring-2
                                focus:ring-indigo-500 text-sm"
                            >
                                <option value="pending">
                                    Pending
                                </option>
                                <option value="paid">
                                    Paid
                                </option>
                                <option value="cancelled">
                                    Cancelled
                                </option>
                            </select>
                        </div>

                        {/* ================= ITEMS ================= */}

                        <div className="bg-white/5
                        rounded-2xl p-4 md:p-6">

                            <h2 className="text-base md:text-lg
                            font-semibold text-white mb-4">
                                Order Items
                            </h2>

                            <div className="space-y-4">
                                {order.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex flex-col sm:flex-row
                                        sm:items-center justify-between
                                        gap-4 bg-black/30 p-4
                                        rounded-xl"
                                    >
                                        <div className="flex-1">
                                            <p className="text-white
                                            text-sm font-medium">
                                                {item.productName}
                                            </p>

                                            <p className="text-xs
                                            text-zinc-400">
                                                {formatDZD(item.price)}
                                            </p>
                                        </div>

                                        <input
                                            type="number"
                                            min={1}
                                            value={item.quantity}
                                            onChange={(e) =>
                                                updateQuantity(
                                                    item.id,
                                                    Number(e.target.value)
                                                )
                                            }
                                            className="w-24 bg-white/10
                                            border border-white/10 p-2
                                            rounded-lg text-white
                                            text-center focus:outline-none
                                            focus:ring-2
                                            focus:ring-indigo-500 text-sm"
                                        />

                                        <div className="text-indigo-400
                                        font-semibold text-sm">
                                            {formatDZD(
                                                item.price *
                                                item.quantity
                                            )}
                                        </div>

                                        <button
                                            onClick={() =>
                                                removeItem(item.id)
                                            }
                                            className="text-red-400
                                            hover:text-red-600
                                            transition"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* ================= TOTAL ================= */}

                            <div className="mt-6 text-right
                            text-lg md:text-2xl
                            font-bold text-white">
                                Total:{" "}
                                {formatDZD(
                                    order.items.reduce(
                                        (acc, item) =>
                                            acc +
                                            item.price *
                                            item.quantity,
                                        0
                                    )
                                )}
                            </div>
                        </div>

                        {/* ================= SAVE ================= */}

                        <div className="flex justify-end">
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="flex items-center
                                justify-center gap-2
                                px-6 py-3 rounded-xl
                                bg-green-600 hover:bg-green-700
                                transition text-white
                                font-semibold
                                disabled:opacity-50
                                disabled:cursor-not-allowed
                                w-full sm:w-auto text-sm"
                            >
                                <Save size={18} />
                                {saving
                                    ? "Saving..."
                                    : "Save Changes"}
                            </button>
                        </div>

                    </div>
                )}
            </motion.div>
        </div>
    );
}