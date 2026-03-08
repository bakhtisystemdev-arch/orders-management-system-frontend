// src/pages/auth/Login.tsx

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { login as loginApi } from "../../api/auth.api.ts";
import { useAuth } from "../../context/AuthContext.tsx";
import { Eye, EyeOff, Mail, Lock, UserPlus, LogIn } from "lucide-react";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { refreshUser } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const from = (location.state as any)?.from?.pathname || "/";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            setLoading(true);

            await loginApi({ email, password });
            await refreshUser();

            navigate(from, { replace: true });

        } catch (err: any) {
            setError(err?.response?.data?.message || "Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-indigo-950 p-6 relative overflow-hidden">

            {/* Glow Background */}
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
                        Welcome Back
                    </h1>
                    <p className="text-zinc-500 mt-2 text-sm">
                        Secure access to your dashboard
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Email */}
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

                    {/* Password */}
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
                                placeholder="Enter your password"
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

                    {/* Error */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-xl p-3"
                        >
                            {error}
                        </motion.div>
                    )}

                    {/* ================= LOGIN ICON BUTTON ================= */}

                    <div className="flex justify-center">
                        <button
                            type="submit"
                            disabled={loading}
                            title="Login"
                            className="p-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition-all duration-300 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1 }}
                                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                />
                            ) : (
                                <LogIn size={20} />
                            )}
                        </button>
                    </div>

                    {/* ================= REGISTER ICON LINK ================= */}

                    <div className="flex justify-center mt-2">
                        <button
                            type="button"
                            onClick={() => navigate("/register")}
                            title="Create Account"
                            className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white transition"
                        >
                            <UserPlus size={18} />
                        </button>
                    </div>

                </form>
            </motion.div>
        </div>
    );
}