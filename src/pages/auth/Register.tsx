// src/pages/auth/Register.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { register } from "../../api/auth.api.ts";
import { Eye, EyeOff, Mail, Lock, User, UserPlus } from "lucide-react";
import toast from "react-hot-toast";

export default function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            await register({ name, email, password, confirmPassword });
            toast.success("Register successfully registered!");
            navigate("/login");
        } catch (err: any) {
            setError(err?.response?.data?.message || "Registration failed");
            toast.error(err?.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-indigo-950 p-6 relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl -top-40 -left-40 animate-pulse" />
            <div className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl -bottom-40 -right-40 animate-pulse" />

            {/* Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md backdrop-blur-2xl bg-white/5 border border-white/10 shadow-2xl rounded-3xl p-8 relative z-10"
            >

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white tracking-wide">
                        Create Account
                    </h1>
                    <p className="text-zinc-500 mt-2 text-sm">
                        Join our platform today
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Fields remain unchanged */}
                    {/* ================= NAME ================= */}
                    <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                            Full Name
                        </label>

                        <div className="relative">
                            <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 rounded-xl bg-transparent border border-white/5 text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>
                    </div>

                    {/* ================= EMAIL ================= */}
                    <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                            Email
                        </label>

                        <div className="relative">
                            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 rounded-xl bg-transparent border border-white/5 text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                    </div>

                    {/* ================= PASSWORD ================= */}
                    <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />

                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-12 py-3 rounded-xl bg-transparent border border-white/5 text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
                                placeholder="Create password"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* ================= CONFIRM PASSWORD ================= */}
                    <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                            Confirm Password
                        </label>

                        <div className="relative">
                            <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />

                            <input
                                type={showPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full pl-10 pr-12 py-3 rounded-xl bg-transparent border border-white/5 text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all duration-300"
                                placeholder="Confirm password"
                                required
                            />
                        </div>
                    </div>

                    {/* ================= ERROR ================= */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-xl p-3"
                        >
                            {error}
                        </motion.div>
                    )}

                    {/* ================= ICON-ONLY SUBMIT ================= */}
                    <div className="flex flex-col items-center gap-4">

                        {/* Register Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            title="Create Account"
                            className="p-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition-all duration-300 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1 }}
                                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                />
                            ) : (
                                <UserPlus size={20} />
                            )}
                        </button>

                        {/* ================= LOGIN ICON BUTTON ================= */}
                        <button
                            type="button"
                            onClick={() => navigate("/login")}
                            title="Go to Login"
                            className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white transition-all duration-300"
                        >
                            <Lock size={18} />
                        </button>

                    </div>

                </form>
            </motion.div>
        </div>
    );
}