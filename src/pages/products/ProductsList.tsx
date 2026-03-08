// src/pages/production/ProductsList.tsx

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { Eye, Edit, Trash2 } from "lucide-react";

interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    createdAt: string;
}

export default function ProductsList() {
    const navigate = useNavigate();

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    /* ================= FETCH ================= */

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await api.get("/products");
            setProducts(res.data.data);
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Failed to fetch products"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    /* ================= DELETE ================= */

    const handleDelete = async () => {
        if (!selectedId) return;

        try {
            setDeleting(true);
            await api.delete(`/products/${selectedId}`);

            toast.success("Product deleted");
            setProducts(prev =>
                prev.filter(p => p.id !== selectedId)
            );

        } catch {
            toast.error("Delete failed");
        } finally {
            setDeleting(false);
            setSelectedId(null);
        }
    };

    const formatDZD = (amount: number) =>
        new Intl.NumberFormat("fr-DZ", {
            style: "currency",
            currency: "DZD",
        }).format(amount);

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-indigo-950 p-4 md:p-8">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="backdrop-blur-2xl bg-white/5 rounded-3xl p-6 md:p-8 shadow-2xl"
            >

                {/* ================= HEADER ================= */}

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">

                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white">
                            Products
                        </h1>

                        <p className="text-zinc-400 text-xs md:text-sm mt-1">
                            Manage your production inventory
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">

                        <button
                            onClick={fetchProducts}
                            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white w-full md:w-auto text-sm"
                        >
                            Refresh
                        </button>

                        <button
                            onClick={() => navigate("/products/create")}
                            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white w-full md:w-auto text-sm"
                        >
                            + Add Product
                        </button>

                    </div>

                </div>

                {/* ================= STATES ================= */}

                {loading && (
                    <div className="text-center text-zinc-400 py-10 text-sm">
                        Loading products...
                    </div>
                )}

                {error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                {!loading && products.length === 0 && !error && (
                    <div className="text-center text-zinc-500 py-20 text-sm">
                        No products found
                    </div>
                )}

                {/* ================= TABLE ================= */}

                {products.length > 0 && (
                    <div className="overflow-x-auto rounded-2xl">

                        <table className="w-full min-w-[600px] text-xs md:text-sm text-zinc-300">

                            <thead className="border-b border-white/10">
                            <tr>
                                <th className="py-3 px-4 text-left">Name</th>
                                <th className="py-3 px-4 text-left">Price</th>
                                <th className="py-3 px-4 text-left">Stock</th>
                                <th className="py-3 px-4 text-left">Created</th>
                                <th className="py-3 px-4 text-left">Actions</th>
                            </tr>
                            </thead>

                            <tbody>

                            {products.map(product => (
                                <motion.tr
                                    key={product.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="border-b border-white/5 hover:bg-white/5 transition"
                                >

                                    <td
                                        className="px-4 py-3 font-medium text-white cursor-pointer break-words"
                                        onClick={() =>
                                            navigate(`/products/${product.id}`)
                                        }
                                    >
                                        {product.name}
                                    </td>

                                    <td className="px-4 py-3 whitespace-nowrap">
                                        {formatDZD(product.price)}
                                    </td>

                                    <td className="px-4 py-3">
                                            <span
                                                className={`px-3 py-1 rounded-full text-[10px] md:text-xs font-semibold ${
                                                    product.stock > 10
                                                        ? "bg-green-500/20 text-green-400"
                                                        : product.stock > 0
                                                            ? "bg-yellow-500/20 text-yellow-400"
                                                            : "bg-red-500/20 text-red-400"
                                                }`}
                                            >
                                                {product.stock}
                                            </span>
                                    </td>

                                    <td className="px-4 py-3 whitespace-nowrap">
                                        {new Date(product.createdAt).toLocaleDateString()}
                                    </td>

                                    <td className="px-4 py-3">
                                        <div className="flex gap-3 flex-wrap">

                                            <button
                                                onClick={() =>
                                                    navigate(`/products/${product.id}`)
                                                }
                                                className="text-indigo-400 hover:text-indigo-600"
                                            >
                                                <Eye size={16} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    navigate(`/products/edit/${product.id}`)
                                                }
                                                className="text-green-400 hover:text-green-600"
                                            >
                                                <Edit size={16} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    setSelectedId(product.id)
                                                }
                                                className="text-red-400 hover:text-red-600"
                                            >
                                                <Trash2 size={16} />
                                            </button>

                                        </div>
                                    </td>

                                </motion.tr>
                            ))}

                            </tbody>

                        </table>

                    </div>
                )}

            </motion.div>

            {/* ================= DELETE MODAL ================= */}

            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    >

                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-md"
                        >

                            <h2 className="text-lg md:text-xl font-bold text-white mb-4">
                                Delete Product?
                            </h2>

                            <p className="text-zinc-400 text-sm mb-6">
                                This action cannot be undone.
                            </p>

                            <div className="flex flex-col sm:flex-row justify-end gap-3">

                                <button
                                    onClick={() => setSelectedId(null)}
                                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white w-full sm:w-auto text-sm"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white disabled:opacity-50 w-full sm:w-auto text-sm"
                                >
                                    {deleting ? "Deleting..." : "Delete"}
                                </button>

                            </div>

                        </motion.div>

                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}