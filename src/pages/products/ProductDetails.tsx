// src/pages/production/ProductDetails.tsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";

interface Product {
    id: string;
    name: string;
    price: number;
    stockQuantity: number;
    description: string;
    createdAt: string;
    updatedAt: string;
}

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [deleting, setDeleting] = useState(false);

    /* ================= FETCH ================= */

    const fetchProduct = async () => {
        try {
            const res = await api.get(`/products/${id}`);
            setProduct(res.data.product);
        } catch (err: any) {
            setError(
                err?.response?.data?.message || "Failed to load product"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchProduct();
    }, [id]);

    /* ================= DELETE ================= */

    const handleDelete = async () => {
        try {
            setDeleting(true);
            await api.delete(`/products/${id}`);

            toast.success("Product deleted");
            navigate("/products");
        } catch {
            toast.error("Delete failed");
        } finally {
            setDeleting(false);
            setConfirmDelete(false);
        }
    };

    const formatDate = (date?: string) =>
        date ? new Date(date).toLocaleString() : "—";

    const formatDZD = (amount: number) =>
        new Intl.NumberFormat("fr-DZ", {
            style: "currency",
            currency: "DZD",
        }).format(amount);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black text-white text-sm md:text-lg">
                Loading product...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black text-red-400 text-sm md:text-lg">
                {error || "Product not found"}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-indigo-950 p-4 md:p-8 flex items-center justify-center">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-3xl backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-6 md:p-10"
            >

                {/* ================= HEADER ================= */}

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">

                    {/* Back Button */}
                    <button
                        onClick={() => navigate("/products")}
                        className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/5 hover:bg-white/10 transition border border-white/10"
                    >
                        <ArrowLeft size={20} className="text-white" />
                    </button>

                    {/* Title */}
                    <div className="flex-1">
                        <h1 className="text-2xl md:text-4xl font-bold text-white break-words">
                            {product.name}
                        </h1>

                        <p className="text-zinc-400 text-xs md:text-sm mt-1">
                            Product ID: {product.id}
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 w-full md:w-auto flex-col sm:flex-row">
                        <button
                            onClick={() =>
                                navigate(`/products/edit/${product.id}`)
                            }
                            className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white transition w-full md:w-auto text-sm"
                        >
                            <Edit size={16} />
                            Edit
                        </button>

                        <button
                            onClick={() => setConfirmDelete(true)}
                            className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white transition w-full md:w-auto text-sm"
                        >
                            <Trash2 size={16} />
                            Delete
                        </button>
                    </div>

                </div>

                {/* ================= PRODUCT INFO ================= */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-zinc-300">

                    {/* PRICE */}
                    <div>
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Price
                        </h2>

                        <p className="text-xl md:text-2xl font-semibold text-indigo-400 break-words">
                            {formatDZD(Number(product.price))}
                        </p>
                    </div>

                    {/* STOCK */}
                    <div>
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Stock
                        </h2>

                        <span
                            className={`inline-block px-4 py-2 rounded-full text-xs md:text-sm font-semibold ${
                                product.stockQuantity > 10
                                    ? "bg-green-500/20 text-green-400"
                                    : product.stockQuantity > 0
                                        ? "bg-yellow-500/20 text-yellow-400"
                                        : "bg-red-500/20 text-red-400"
                            }`}
                        >
                            {product.stockQuantity} Units
                        </span>
                    </div>

                    {/* DESCRIPTION */}
                    <div className="md:col-span-2">
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Description
                        </h2>

                        <p className="text-white bg-white/5 p-4 md:p-5 rounded-xl border border-white/10 text-sm md:text-base break-words">
                            {product.description ||
                                "No description provided."}
                        </p>
                    </div>

                    {/* DATES */}
                    <div>
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Created
                        </h2>

                        <p className="text-white text-sm md:text-base">
                            {formatDate(product.createdAt)}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Updated
                        </h2>

                        <p className="text-white text-sm md:text-base">
                            {formatDate(product.updatedAt)}
                        </p>
                    </div>

                </div>

            </motion.div>

            {/* ================= DELETE MODAL ================= */}

            <AnimatePresence>
                {confirmDelete && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            className="bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-md"
                        >
                            <h2 className="text-lg md:text-xl font-bold text-white mb-3">
                                Delete Product?
                            </h2>

                            <p className="text-zinc-400 text-sm mb-6">
                                This action cannot be undone.
                            </p>

                            <div className="flex flex-col sm:flex-row justify-end gap-3">
                                <button
                                    onClick={() =>
                                        setConfirmDelete(false)
                                    }
                                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white w-full sm:w-auto"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white disabled:opacity-50 w-full sm:w-auto"
                                >
                                    {deleting
                                        ? "Deleting..."
                                        : "Confirm Delete"}
                                </button>
                            </div>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}