// src/pages/customers/CustomersList.tsx

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getCustomers } from "../../api/customer.api";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { Trash2, Edit } from "lucide-react";

interface Customer {
    id: string;
    name: string;
    email: string;
    phone?: string;
    createdAt: string;
}

export default function CustomersList() {
    const navigate = useNavigate();

    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [search, setSearch] = useState("");
    const [total, setTotal] = useState(0);

    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    /* ================= FETCH ================= */

    const fetchCustomers = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await getCustomers({
                page,
                limit,
                search: search || undefined,
                sortOrder: "desc",
            });

            setCustomers(res.data);
            setTotal(res.total);
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Failed to load customers"
            );
        } finally {
            setLoading(false);
        }
    }, [page, limit, search]);

    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

    const totalPages = Math.ceil(total / limit);

    /* ================= DELETE ================= */

    const handleDelete = async () => {
        if (!deleteId) return;

        try {
            setDeleting(true);
            await api.delete(`/customers/${deleteId}`);

            toast.success("Customer deleted successfully");

            setCustomers((prev) =>
                prev.filter((customer) => customer.id !== deleteId)
            );

            setDeleteId(null);
        } catch {
            toast.error("Failed to delete customer");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-indigo-950 p-4 md:p-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-4 md:p-8"
            >
                {/* ================= HEADER ================= */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6 md:mb-8">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white">
                            Customers
                        </h1>
                        <p className="text-zinc-400 text-xs md:text-sm mt-1">
                            Manage your customer database
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                        <input
                            type="text"
                            placeholder="Search customers..."
                            value={search}
                            onChange={(e) => {
                                setPage(1);
                                setSearch(e.target.value);
                            }}
                            className="px-4 py-2 rounded-xl bg-white/10
                            border border-white/10 text-white
                            focus:outline-none focus:ring-2 focus:ring-indigo-500
                            w-full"
                        />

                        <button
                            onClick={() =>
                                navigate("/customers/create")
                            }
                            className="px-4 py-2 rounded-xl
                            bg-indigo-600 hover:bg-indigo-700
                            transition text-white text-sm
                            w-full sm:w-auto"
                        >
                            + Add Customer
                        </button>
                    </div>
                </div>

                {/* ================= STATES ================= */}

                {loading && (
                    <div className="text-center text-zinc-400 py-10 text-sm">
                        Loading customers...
                    </div>
                )}

                {error && (
                    <div className="bg-red-500/10 border border-red-500/30
                    text-red-400 p-4 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                {!loading && customers.length === 0 && !error && (
                    <div className="text-center text-zinc-500 py-16 text-sm">
                        No customers found
                    </div>
                )}

                {/* ================= TABLE ================= */}

                {customers.length > 0 && (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs md:text-sm text-zinc-300 min-w-[600px]">
                                <thead className="border-b border-white/10">
                                <tr>
                                    <th className="px-4 py-3 text-left">Name</th>
                                    <th className="px-4 py-3 text-left">Email</th>
                                    <th className="px-4 py-3 text-left">Phone</th>
                                    <th className="px-4 py-3 text-left">Created</th>
                                    <th className="px-4 py-3 text-left">Actions</th>
                                </tr>
                                </thead>

                                <tbody>
                                {customers.map((customer) => (
                                    <motion.tr
                                        key={customer.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="border-b border-white/5 hover:bg-white/5 transition"
                                    >
                                        <td
                                            className="px-4 py-3 text-white font-medium cursor-pointer"
                                            onClick={() =>
                                                navigate(
                                                    `/customers/${customer.id}`
                                                )
                                            }
                                        >
                                            {customer.name}
                                        </td>

                                        <td className="px-4 py-3">
                                            {customer.email}
                                        </td>

                                        <td className="px-4 py-3">
                                            {customer.phone || "—"}
                                        </td>

                                        <td className="px-4 py-3">
                                            {new Date(
                                                customer.createdAt
                                            ).toLocaleDateString()}
                                        </td>

                                        <td className="px-4 py-3">
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        navigate(
                                                            `/customers/edit/${customer.id}`
                                                        );
                                                    }}
                                                    className="text-indigo-400 hover:text-indigo-300"
                                                >
                                                    <Edit size={16} />
                                                </button>

                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setDeleteId(
                                                            customer.id
                                                        );
                                                    }}
                                                    className="text-red-400 hover:text-red-300"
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

                        {/* ================= PAGINATION ================= */}

                        <div className="flex flex-col sm:flex-row
                        justify-between items-center gap-4 mt-6 text-xs md:text-sm text-zinc-400">
                            <span>
                                Page {page} of {totalPages || 1}
                            </span>

                            <div className="flex gap-3">
                                <button
                                    disabled={page === 1}
                                    onClick={() =>
                                        setPage((p) => p - 1)
                                    }
                                    className="px-3 py-1 rounded-lg
                                    bg-white/5 hover:bg-white/10
                                    disabled:opacity-40"
                                >
                                    Previous
                                </button>

                                <button
                                    disabled={page >= totalPages}
                                    onClick={() =>
                                        setPage((p) => p + 1)
                                    }
                                    className="px-3 py-1 rounded-lg
                                    bg-white/5 hover:bg-white/10
                                    disabled:opacity-40"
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
                            className="bg-zinc-950 border border-white/10
                            rounded-2xl p-6 w-full max-w-md"
                        >
                            <h2 className="text-lg font-bold text-white mb-3">
                                Delete Customer?
                            </h2>

                            <p className="text-zinc-400 text-xs mb-6">
                                This action cannot be undone.
                            </p>

                            <div className="flex flex-col sm:flex-row
                            justify-end gap-3">
                                <button
                                    onClick={() => setDeleteId(null)}
                                    className="px-4 py-2 rounded-xl
                                    bg-white/5 hover:bg-white/10
                                    border border-white/10 text-white
                                    w-full sm:w-auto"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="px-4 py-2 rounded-xl
                                    bg-red-600 hover:bg-red-700
                                    text-white font-semibold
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