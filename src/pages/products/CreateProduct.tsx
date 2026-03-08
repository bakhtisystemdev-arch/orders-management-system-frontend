// src/pages/production/CreateProduct.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../api/axios.ts";
import { DollarSign, Package, Layers, FileText } from "lucide-react";
import toast from "react-hot-toast";

export default function CreateProduct() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [price, setPrice] = useState<number>(0);
    const [stockQuantity, setStockQuantity] = useState<number>(0);
    const [description, setDescription] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /* ================= SUBMIT ================= */

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            setLoading(true);

            await api.post("/products", {
                name,
                price,
                stockQuantity,
                description,
            });

            toast.success("Product created successfully");
            navigate("/products");
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Failed to create product"
            );
            toast.error("Product creation failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen
        bg-gradient-to-br from-black via-zinc-950 to-indigo-950
        p-4 md:p-8 flex items-center justify-center">

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-2xl
                backdrop-blur-2xl bg-white/5
                border border-white/10
                rounded-3xl shadow-2xl
                p-6 md:p-10"
            >

                {/* ================= HEADER ================= */}

                <div className="mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-3xl
                    font-bold text-white">
                        Create Product
                    </h1>

                    <p className="text-zinc-400 text-xs md:text-sm mt-2">
                        Add new product to your inventory
                    </p>
                </div>

                {/* ================= FORM ================= */}

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* ===== PRODUCT NAME ===== */}

                    <div>
                        <label className="text-xs md:text-sm
                        text-zinc-300 mb-2 block">
                            Product Name
                        </label>

                        <div className="relative">
                            <Package
                                size={18}
                                className="absolute left-3 top-1/2
                                -translate-y-1/2 text-zinc-500"
                            />

                            <input
                                type="text"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                                placeholder="Enter product name"
                                required
                                className="w-full pl-10 pr-4 py-3
                                rounded-xl bg-white/10
                                border border-white/10
                                text-white placeholder:text-zinc-500
                                focus:outline-none
                                focus:ring-2
                                focus:ring-indigo-500
                                text-sm"
                            />
                        </div>
                    </div>

                    {/* ===== PRICE + STOCK ===== */}

                    <div className="grid grid-cols-1
                    md:grid-cols-2 gap-4 md:gap-6">

                        {/* PRICE */}
                        <div>
                            <label className="text-xs md:text-sm
                            text-zinc-300 mb-2 block">
                                Price
                            </label>

                            <div className="relative">
                                <DollarSign
                                    size={18}
                                    className="absolute left-3 top-1/2
                                    -translate-y-1/2 text-zinc-500"
                                />

                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) =>
                                        setPrice(
                                            Number(e.target.value)
                                        )
                                    }
                                    min="0"
                                    step="0.01"
                                    required
                                    className="w-full pl-10 pr-4 py-3
                                    rounded-xl bg-white/10
                                    border border-white/10
                                    text-white focus:outline-none
                                    focus:ring-2
                                    focus:ring-indigo-500
                                    text-sm"
                                />
                            </div>

                            <p className="text-xs text-zinc-500 mt-1">
                                Currency: DZD
                            </p>
                        </div>

                        {/* STOCK */}
                        <div>
                            <label className="text-xs md:text-sm
                            text-zinc-300 mb-2 block">
                                Stock Quantity
                            </label>

                            <div className="relative">
                                <Layers
                                    size={18}
                                    className="absolute left-3 top-1/2
                                    -translate-y-1/2 text-zinc-500"
                                />

                                <input
                                    type="number"
                                    value={stockQuantity}
                                    onChange={(e) =>
                                        setStockQuantity(
                                            Number(e.target.value)
                                        )
                                    }
                                    min="0"
                                    required
                                    className="w-full pl-10 pr-4 py-3
                                    rounded-xl bg-white/10
                                    border border-white/10
                                    text-white focus:outline-none
                                    focus:ring-2
                                    focus:ring-indigo-500
                                    text-sm"
                                />
                            </div>
                        </div>

                    </div>

                    {/* ===== DESCRIPTION ===== */}

                    <div>
                        <label className="text-xs md:text-sm
                        text-zinc-300 mb-2 block">
                            Description
                        </label>

                        <div className="relative">
                            <FileText
                                size={18}
                                className="absolute left-3 top-3
                                text-zinc-500"
                            />

                            <textarea
                                rows={4}
                                value={description}
                                onChange={(e) =>
                                    setDescription(e.target.value)
                                }
                                placeholder="Product description..."
                                className="w-full pl-10 pr-4 py-3
                                rounded-xl bg-white/10
                                border border-white/10
                                text-white placeholder:text-zinc-500
                                focus:outline-none
                                focus:ring-2
                                focus:ring-indigo-500
                                text-sm"
                            />
                        </div>
                    </div>

                    {/* ===== ERROR ===== */}

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-red-500/10 border
                            border-red-500/30 text-red-400
                            p-3 md:p-4 rounded-xl text-xs md:text-sm"
                        >
                            {error}
                        </motion.div>
                    )}

                    {/* ===== ACTIONS ===== */}

                    <div className="flex flex-col sm:flex-row
                    justify-end gap-3 md:gap-4">

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/products")
                            }
                            className="px-6 py-3 rounded-xl
                            bg-white/5 hover:bg-white/10
                            border border-white/10
                            text-white transition
                            w-full sm:w-auto text-sm"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-3 rounded-xl
                            bg-gradient-to-r from-indigo-600
                            to-purple-600 hover:opacity-90
                            transition font-semibold
                            text-white disabled:opacity-50
                            disabled:cursor-not-allowed
                            w-full sm:w-auto text-sm"
                        >
                            {loading ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{
                                        repeat: Infinity,
                                        duration: 1,
                                    }}
                                    className="w-5 h-5 border-2
                                    border-white border-t-transparent
                                    rounded-full mx-auto"
                                />
                            ) : (
                                "Create Product"
                            )}
                        </button>

                    </div>

                </form>

            </motion.div>
        </div>
    );
}