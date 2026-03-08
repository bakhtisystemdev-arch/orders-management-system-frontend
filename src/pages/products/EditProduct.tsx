// src/pages/production/EditProduct.tsx

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { Package, DollarSign, Layers, FileText, Trash2 } from "lucide-react";

interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    description: string;
}

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [confirmDelete, setConfirmDelete] = useState(false);

    /* ================= FETCH ================= */

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const res = await api.get(`/products/${id}`);
            setProduct(res.data);
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Failed to load product"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchProduct();
    }, [id]);

    /* ================= SAVE ================= */

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!product) return;

        try {
            setSaving(true);
            await api.put(`/products/${id}`, product);

            toast.success("Product updated");
            navigate("/products");
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Update failed"
            );
            toast.error("Update failed");
        } finally {
            setSaving(false);
        }
    };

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

    if (loading || !product) {
        return (
            <div className="min-h-screen flex items-center justify-center
            bg-gradient-to-br from-black via-zinc-950 to-indigo-950
            text-white text-sm md:text-base">
                {loading ? "Loading product..." : error}
            </div>
        );
    }

    return (
        <div className="min-h-screen
        bg-gradient-to-br from-black via-zinc-950 to-indigo-950
        p-4 md:p-8 flex items-center justify-center">

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl
                backdrop-blur-2xl bg-white/5
                border border-white/10
                rounded-3xl shadow-2xl
                p-6 md:p-10"
            >

                {/* ================= HEADER ================= */}

                <div className="flex flex-col sm:flex-row
                justify-between items-start sm:items-center
                gap-4 mb-6">

                    <div>
                        <h1 className="text-2xl md:text-3xl
                        font-bold text-white">
                            Edit Product
                        </h1>

                        <p className="text-zinc-400
                        text-xs md:text-sm mt-2">
                            Update product information
                        </p>
                    </div>

                    {/* DELETE BUTTON */}
                    <button
                        onClick={() => setConfirmDelete(true)}
                        className="flex items-center justify-center
                        gap-2 px-4 py-2 rounded-xl
                        bg-red-600 hover:bg-red-700
                        text-white transition
                        w-full sm:w-auto text-sm"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>
                </div>

                {/* ================= FORM ================= */}

                <form onSubmit={handleSave} className="space-y-6">

                    {/* PRODUCT NAME */}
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
                                value={product.name}
                                onChange={(e) =>
                                    setProduct({
                                        ...product,
                                        name: e.target.value,
                                    })
                                }
                                required
                                className="w-full pl-10 pr-4 py-3
                                rounded-xl bg-white/10
                                border border-white/10
                                text-white
                                focus:outline-none
                                focus:ring-2
                                focus:ring-indigo-500
                                text-sm"
                            />
                        </div>
                    </div>

                    {/* PRICE + STOCK */}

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
                                    value={product.price}
                                    step="0.01"
                                    onChange={(e) =>
                                        setProduct({
                                            ...product,
                                            price: Number(e.target.value),
                                        })
                                    }
                                    required
                                    className="w-full pl-10 pr-4 py-3
                                    rounded-xl bg-white/10
                                    border border-white/10
                                    text-white
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-indigo-500
                                    text-sm"
                                />
                            </div>
                        </div>

                        {/* STOCK */}
                        <div>
                            <label className="text-xs md:text-sm
                            text-zinc-300 mb-2 block">
                                Stock
                            </label>

                            <div className="relative">
                                <Layers
                                    size={18}
                                    className="absolute left-3 top-1/2
                                    -translate-y-1/2 text-zinc-500"
                                />

                                <input
                                    type="number"
                                    value={product.stock}
                                    onChange={(e) =>
                                        setProduct({
                                            ...product,
                                            stock: Number(e.target.value),
                                        })
                                    }
                                    required
                                    className="w-full pl-10 pr-4 py-3
                                    rounded-xl bg-white/10
                                    border border-white/10
                                    text-white
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-indigo-500
                                    text-sm"
                                />
                            </div>
                        </div>

                    </div>

                    {/* DESCRIPTION */}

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
                                value={product.description}
                                onChange={(e) =>
                                    setProduct({
                                        ...product,
                                        description: e.target.value,
                                    })
                                }
                                className="w-full pl-10 pr-4 py-3
                                rounded-xl bg-white/10
                                border border-white/10
                                text-white
                                focus:outline-none
                                focus:ring-2
                                focus:ring-indigo-500
                                text-sm"
                            />
                        </div>
                    </div>

                    {/* ERROR */}

                    {error && (
                        <div className="bg-red-500/10
                        border border-red-500/30
                        text-red-400 p-3 md:p-4
                        rounded-xl text-xs md:text-sm">
                            {error}
                        </div>
                    )}

                    {/* ACTIONS */}

                    <div className="flex flex-col sm:flex-row
                    justify-end gap-3 md:gap-4">

                        <button
                            type="button"
                            onClick={() => navigate("/products")}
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
                            disabled={saving}
                            className="px-6 py-3 rounded-xl
                            bg-gradient-to-r from-indigo-600
                            to-purple-600 hover:opacity-90
                            transition font-semibold
                            text-white disabled:opacity-50
                            w-full sm:w-auto text-sm"
                        >
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                    </div>

                </form>

            </motion.div>

            {/* ================= DELETE MODAL ================= */}

            <AnimatePresence>
                {confirmDelete && (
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
                                Delete Product?
                            </h2>

                            <p className="text-zinc-400
                            text-xs md:text-sm mb-6">
                                This action cannot be undone.
                            </p>

                            <div className="flex flex-col sm:flex-row
                            justify-end gap-3">

                                <button
                                    onClick={() =>
                                        setConfirmDelete(false)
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