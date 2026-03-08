// src/pages/customers/CustomerDetails.tsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { Trash2, Edit, ArrowLeft } from "lucide-react";

interface Customer {
    id: string;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    createdAt: string;
    updatedAt: string;
}

export default function CustomerDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState<Customer | null>(null);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showConfirm, setShowConfirm] = useState(false);

    const fetchCustomer = async () => {
        try {
            const res = await api.get(`/customers/${id}`);
            setCustomer(res.data.customer);
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                "Failed to load customer"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchCustomer();
    }, [id]);

    /* ================= DELETE CUSTOMER ================= */
    const handleDelete = async () => {
        try {
            setDeleting(true);
            await api.delete(`/customers/${id}`);
            toast.success("Customer deleted successfully");
            navigate("/customers");
        } catch {
            toast.error("Failed to delete customer");
        } finally {
            setDeleting(false);
            setShowConfirm(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center
                bg-gradient-to-br from-black via-zinc-950 to-indigo-950
                text-white text-sm md:text-base">
                Loading customer...
            </div>
        );
    }

    if (error || !customer) {
        return (
            <div className="min-h-screen flex items-center justify-center
                bg-gradient-to-br from-black via-zinc-950 to-indigo-950
                text-red-400 text-sm md:text-base p-4 text-center">
                {error || "Customer not found"}
            </div>
        );
    }

    return (
        <div className="min-h-screen
            bg-gradient-to-br from-black via-zinc-950 to-indigo-950
            p-4 md:p-8 flex items-center justify-center">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-3xl
                backdrop-blur-2xl bg-white/5 border border-white/10
                rounded-3xl shadow-2xl
                p-6 md:p-10"
            >

                {/* Header */}
                <div className="mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-4xl font-bold text-white mb-2 break-words">
                        {customer.name}
                    </h1>

                    <p className="text-zinc-500 text-xs md:text-sm">
                        Customer ID: {customer.id}
                    </p>
                </div>

                {/* Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-zinc-300 text-sm md:text-base">

                    <div>
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Email
                        </h2>
                        <p className="text-white break-words">
                            {customer.email}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Phone
                        </h2>
                        <p className="text-white">
                            {customer.phone || "—"}
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Address
                        </h2>

                        <p className="text-white bg-white/5 p-3 md:p-4
                        rounded-xl border border-white/10 break-words">
                            {customer.address || "No address provided."}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Created
                        </h2>
                        <p className="text-white text-xs md:text-sm">
                            {new Date(customer.createdAt).toLocaleString()}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xs uppercase text-zinc-500 mb-2">
                            Updated
                        </h2>
                        <p className="text-white text-xs md:text-sm">
                            {new Date(customer.updatedAt).toLocaleString()}
                        </p>
                    </div>

                </div>

                {/* ================= ACTION BUTTONS ================= */}
                <div className="flex flex-col sm:flex-row
                    justify-between gap-4 mt-8 md:mt-10">

                    {/* Back */}
                    <button
                        onClick={() => navigate("/customers")}
                        className="flex items-center justify-center gap-2
                        px-5 py-3 rounded-xl
                        bg-white/5 hover:bg-white/10
                        border border-white/10
                        text-white transition w-full sm:w-auto"
                    >
                        <ArrowLeft size={18} />
                        Back
                    </button>

                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

                        {/* Edit */}
                        <button
                            onClick={() =>
                                navigate(`/customers/edit/${customer.id}`)
                            }
                            className="flex items-center justify-center gap-2
                            px-5 py-3 rounded-xl
                            bg-gradient-to-r from-indigo-600 to-purple-600
                            text-white font-semibold hover:opacity-90
                            transition w-full sm:w-auto"
                        >
                            <Edit size={18} />
                            Edit
                        </button>

                        {/* Delete */}
                        <button
                            onClick={() => setShowConfirm(true)}
                            className="flex items-center justify-center gap-2
                            px-5 py-3 rounded-xl
                            bg-red-500/10 border border-red-500/40
                            text-red-400 hover:bg-red-500
                            hover:text-white transition
                            w-full sm:w-auto"
                        >
                            <Trash2 size={18} />
                            Delete
                        </button>

                    </div>
                </div>
            </motion.div>

            {/* ================= CONFIRM DELETE MODAL ================= */}
            <AnimatePresence>
                {showConfirm && (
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
                            rounded-2xl p-6 md:p-8
                            w-full max-w-md"
                        >
                            <h2 className="text-lg md:text-xl font-bold text-white mb-4">
                                Confirm Delete
                            </h2>

                            <p className="text-zinc-400 text-xs md:text-sm mb-6">
                                Are you sure you want to delete this customer?
                                This action cannot be undone.
                            </p>

                            <div className="flex flex-col sm:flex-row
                                justify-end gap-3">

                                <button
                                    onClick={() => setShowConfirm(false)}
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