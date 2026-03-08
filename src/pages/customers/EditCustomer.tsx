// src/pages/customers/EditCustomer.tsx

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../api/axios.ts";
import toast from "react-hot-toast";
import { User, Mail, Phone, MapPin } from "lucide-react";

interface Customer {
    id: string;
    name: string;
    email: string;
    phone?: string;
    address?: string;
}

export default function EditCustomer() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState<Customer | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /* ================= FETCH CUSTOMER ================= */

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

    /* ================= SAVE ================= */

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!customer) return;

        try {
            setSaving(true);

            await api.put(`/customers/${id}`, customer);

            toast.success("Customer updated successfully");
            navigate("/customers");
        } catch (err: any) {
            setError(
                err?.response?.data?.message || "Update failed"
            );
            toast.error("Update failed");
        } finally {
            setSaving(false);
        }
    };

    /* ================= STATES ================= */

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

    /* ================= UI ================= */

    return (
        <div className="min-h-screen
        bg-gradient-to-br from-black via-zinc-950 to-indigo-950
        p-4 md:p-8 flex items-center justify-center">

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-2xl
                backdrop-blur-2xl bg-white/5 border border-white/10
                rounded-3xl shadow-2xl
                p-6 md:p-10"
            >

                {/* Header */}
                <div className="mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-white">
                        Edit Customer
                    </h1>

                    <p className="text-zinc-500 text-xs md:text-sm mt-2">
                        Update customer information
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSave} className="space-y-5 md:space-y-6">

                    {/* Name */}
                    <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                            Full Name
                        </label>

                        <div className="relative">
                            <User
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600"
                            />

                            <input
                                type="text"
                                value={customer.name}
                                onChange={(e) =>
                                    setCustomer({
                                        ...customer,
                                        name: e.target.value,
                                    })
                                }
                                className="w-full pl-10 pr-4 py-3 rounded-xl
                                bg-transparent border border-white/5
                                text-white placeholder:text-zinc-600
                                focus:outline-none focus:border-indigo-500
                                focus:ring-1 focus:ring-indigo-500
                                transition-all duration-300
                                text-sm md:text-base"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                            Email
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600"
                            />

                            <input
                                type="email"
                                value={customer.email}
                                onChange={(e) =>
                                    setCustomer({
                                        ...customer,
                                        email: e.target.value,
                                    })
                                }
                                className="w-full pl-10 pr-4 py-3 rounded-xl
                                bg-transparent border border-white/5
                                text-white placeholder:text-zinc-600
                                focus:outline-none focus:border-indigo-500
                                focus:ring-1 focus:ring-indigo-500
                                transition-all duration-300
                                text-sm md:text-base"
                                required
                            />
                        </div>
                    </div>

                    {/* Phone + Address */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

                        {/* Phone */}
                        <div>
                            <label className="block text-sm text-zinc-400 mb-2">
                                Phone
                            </label>

                            <div className="relative">
                                <Phone
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600"
                                />

                                <input
                                    type="text"
                                    value={customer.phone || ""}
                                    onChange={(e) =>
                                        setCustomer({
                                            ...customer,
                                            phone: e.target.value,
                                        })
                                    }
                                    className="w-full pl-10 pr-4 py-3 rounded-xl
                                    bg-transparent border border-white/5
                                    text-white placeholder:text-zinc-600
                                    focus:outline-none focus:border-indigo-500
                                    focus:ring-1 focus:ring-indigo-500
                                    transition-all duration-300
                                    text-sm md:text-base"
                                />
                            </div>
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm text-zinc-400 mb-2">
                                Address
                            </label>

                            <div className="relative">
                                <MapPin
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600"
                                />

                                <input
                                    type="text"
                                    value={customer.address || ""}
                                    onChange={(e) =>
                                        setCustomer({
                                            ...customer,
                                            address: e.target.value,
                                        })
                                    }
                                    className="w-full pl-10 pr-4 py-3 rounded-xl
                                    bg-transparent border border-white/5
                                    text-white placeholder:text-zinc-600
                                    focus:outline-none focus:border-indigo-500
                                    focus:ring-1 focus:ring-indigo-500
                                    transition-all duration-300
                                    text-sm md:text-base"
                                />
                            </div>
                        </div>

                    </div>

                    {/* Error */}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30
                        text-red-400 p-3 md:p-4 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row
                    justify-end gap-3 md:gap-4">

                        <button
                            type="button"
                            onClick={() => navigate("/customers")}
                            className="px-6 py-3 rounded-xl
                            bg-white/5 hover:bg-white/10
                            border border-white/10 text-white
                            transition w-full sm:w-auto"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="px-6 py-3 rounded-xl
                            bg-gradient-to-r from-indigo-600 to-purple-600
                            hover:opacity-90 transition-all duration-300
                            font-semibold text-white
                            disabled:opacity-50 disabled:cursor-not-allowed
                            w-full sm:w-auto"
                        >
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                    </div>

                </form>

            </motion.div>
        </div>
    );
}