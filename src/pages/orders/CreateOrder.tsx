// src/pages/CreateOrder.tsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { ArrowLeft, Plus, Trash2, Save } from "lucide-react";

interface Customer {
    id: string;
    name: string;
}

interface Product {
    id: string;
    name: string;
    price: number;
}

interface OrderItem {
    product: Product;
    quantity: number;
}

export default function CreateOrder() {
    const navigate = useNavigate();

    const [customers, setCustomers] = useState<Customer[]>([]);
    const [products, setProducts] = useState<Product[]>([]);

    const [selectedCustomer, setSelectedCustomer] = useState("");
    const [items, setItems] = useState<OrderItem[]>([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /* ================= FETCH ================= */

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);

                const [customersRes, productsRes] = await Promise.all([
                    api.get("/customers"),
                    api.get("/products"),
                ]);

                setCustomers(customersRes.data.data);
                setProducts(productsRes.data.data);
            } catch {
                toast.error("Failed to load data");
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    /* ================= ADD PRODUCT ================= */

    const addProduct = (product: Product) => {
        const exists = items.find((i) => i.product.id === product.id);
        if (exists) return;

        setItems([...items, { product, quantity: 1 }]);
    };

    const removeItem = (productId: string) => {
        setItems(items.filter((i) => i.product.id !== productId));
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) return;

        setItems(
            items.map((item) =>
                item.product.id === productId
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    /* ================= TOTAL ================= */

    const total = items.reduce(
        (acc, item) =>
            acc + item.product.price * item.quantity,
        0
    );

    const formatDZD = (amount: number) =>
        new Intl.NumberFormat("fr-DZ", {
            style: "currency",
            currency: "DZD",
        }).format(amount);

    /* ================= CREATE ORDER ================= */

    const handleCreate = async () => {
        if (!selectedCustomer)
            return toast.error("Select a customer");

        if (items.length === 0)
            return toast.error("Add at least one product");

        try {
            setSaving(true);

            await api.post("/orders", {
                customerId: selectedCustomer,
                items: items.map((i) => ({
                    productId: i.product.id,
                    quantity: i.quantity,
                })),
            });

            toast.success("Order created successfully");
            navigate("/orders");
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Failed to create order"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center
            text-white bg-black text-sm md:text-base">
                Loading order data...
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

                {/* HEADER */}
                <div className="flex flex-col sm:flex-row
                items-start sm:items-center gap-4 mb-6">

                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 rounded-xl bg-white/10
                        hover:bg-white/20 transition"
                    >
                        <ArrowLeft size={18} />
                    </button>

                    <h1 className="text-2xl md:text-3xl font-bold text-white">
                        Create Order
                    </h1>
                </div>

                {/* ERROR */}
                {error && (
                    <div className="bg-red-500/10 border
                    border-red-500/30 text-red-400
                    p-3 md:p-4 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                {/* ================= CUSTOMER ================= */}
                <div className="bg-white/5 rounded-2xl p-4 md:p-6 mb-6">
                    <h2 className="text-base md:text-lg font-semibold
                    text-white mb-4">
                        Select Customer
                    </h2>

                    <select
                        value={selectedCustomer}
                        onChange={(e) =>
                            setSelectedCustomer(e.target.value)
                        }
                        className="w-full bg-black/40 border
                        border-white/10 rounded-xl p-3
                        text-white focus:outline-none
                        focus:ring-2 focus:ring-indigo-500 text-sm"
                    >
                        <option value="">
                            Choose Customer
                        </option>

                        {customers.map((customer) => (
                            <option
                                key={customer.id}
                                value={customer.id}
                            >
                                {customer.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* ================= PRODUCTS ================= */}
                <div className="bg-white/5 rounded-2xl p-4 md:p-6 mb-6">
                    <h2 className="text-base md:text-lg
                    font-semibold text-white mb-4">
                        Add Products
                    </h2>

                    <div className="grid grid-cols-1
                    sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="flex justify-between
                                items-center bg-black/30 p-4
                                rounded-xl"
                            >
                                <div>
                                    <p className="text-white text-sm">
                                        {product.name}
                                    </p>
                                    <p className="text-indigo-400 text-xs">
                                        {formatDZD(product.price)}
                                    </p>
                                </div>

                                <button
                                    onClick={() =>
                                        addProduct(product)
                                    }
                                    className="flex items-center gap-2
                                    px-3 py-2 bg-green-600
                                    hover:bg-green-700 rounded-lg
                                    text-xs"
                                >
                                    <Plus size={14} />
                                    Add
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ================= ORDER ITEMS ================= */}
                <div className="bg-white/5 rounded-2xl p-4 md:p-6">
                    <h2 className="text-base md:text-lg
                    font-semibold text-white mb-4">
                        Order Items
                    </h2>

                    {items.map((item) => (
                        <div
                            key={item.product.id}
                            className="flex flex-col sm:flex-row
                            sm:items-center justify-between
                            bg-black/30 p-4 rounded-xl
                            mb-3 gap-3"
                        >
                            <div className="flex-1">
                                <p className="text-white text-sm">
                                    {item.product.name}
                                </p>
                                <p className="text-indigo-400 text-xs">
                                    {formatDZD(item.product.price)}
                                </p>
                            </div>

                            <input
                                type="number"
                                min={1}
                                value={item.quantity}
                                onChange={(e) =>
                                    updateQuantity(
                                        item.product.id,
                                        Number(e.target.value)
                                    )
                                }
                                className="w-24 bg-white/10
                                border border-white/10 p-2
                                rounded-lg text-white text-center
                                focus:outline-none
                                focus:ring-2
                                focus:ring-indigo-500 text-sm"
                            />

                            <div className="text-indigo-400
                            font-semibold text-sm">
                                {formatDZD(
                                    item.product.price *
                                    item.quantity
                                )}
                            </div>

                            <button
                                onClick={() =>
                                    removeItem(item.product.id)
                                }
                                className="text-red-400
                                hover:text-red-600 transition"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}

                    {/* TOTAL */}
                    <div className="text-right
                    text-lg md:text-2xl
                    font-bold text-white mt-6">
                        Total: {formatDZD(total)}
                    </div>
                </div>

                {/* ================= SAVE ================= */}
                <div className="flex justify-end mt-6">
                    <button
                        onClick={handleCreate}
                        disabled={saving}
                        className="flex items-center justify-center
                        gap-2 px-6 py-3 bg-indigo-600
                        hover:bg-indigo-700 rounded-xl
                        text-white font-semibold
                        disabled:opacity-50
                        w-full sm:w-auto text-sm"
                    >
                        <Save size={18} />
                        {saving
                            ? "Creating..."
                            : "Create Order"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}