// src/components/Layout.tsx

import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    LogOut,
    Menu,
    X,
    LayoutDashboard,
    Users,
    ShoppingBag,
    ShoppingCart
} from "lucide-react";
import { useState, ReactNode } from "react";
import { useAuth } from "../context/AuthContext.tsx";
import toast from "react-hot-toast";

export default function Layout() {
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);
    const { logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
            toast.success("Logged out successfully");
            navigate("/login");
        } catch {
            toast.error("Logout failed");
        }
    };

    const closeMobileMenu = () => setMobileOpen(false);

    return (
        <div className="min-h-screen bg-black text-white flex">

            {/* ================= SIDEBAR ================= */}
            <aside className="hidden md:flex w-72 flex-col px-8 py-10 border-r border-white/5 bg-zinc-950">

                {/* Brand */}
                <div className="mb-12">
                    <h1 className="text-xl font-bold tracking-wide">
                        Stockify<span className="text-indigo-500">Pro</span>
                    </h1>
                    <p className="text-xs text-zinc-500 mt-1">
                        Admin Dashboard
                    </p>
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-2 flex-1">
                    <NavItem to="/dashboard" label="Dashboard" icon={<LayoutDashboard size={18} />} />
                    <NavItem to="/customers" label="Customers" icon={<Users size={18} />} />
                    <NavItem to="/products" label="Products" icon={<ShoppingBag size={18} />} />
                    <NavItem to="/orders" label="Orders" icon={<ShoppingCart size={18} />} />
                </nav>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-2xl
          bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white
          transition-all duration-300 mt-6"
                >
                    <LogOut size={17} />
                    Logout
                </button>

                <div className="mt-8 text-xs text-zinc-600">
                    © {new Date().getFullYear()} SystemaDZ
                </div>
            </aside>

            {/* ================= MOBILE TOP BAR ================= */}
            <div className="md:hidden fixed top-0 left-0 right-0 z-50
        flex items-center justify-between px-5 py-4
        bg-black/70 backdrop-blur-xl border-b border-white/5">

                <h1 className="text-lg font-semibold">
                    Systema<span className="text-indigo-500">DZ</span>
                </h1>

                <button
                    onClick={() => setMobileOpen(true)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition"
                >
                    <Menu size={22} />
                </button>
            </div>

            {/* ================= MOBILE DRAWER ================= */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeMobileMenu}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                        />

                        <motion.aside
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "tween", duration: 0.3 }}
                            className="fixed left-0 top-0 h-full w-72 p-8
              bg-zinc-950 border-r border-white/5 z-50 flex flex-col"
                        >
                            <button
                                onClick={closeMobileMenu}
                                className="self-end mb-10 p-2 rounded-xl bg-white/5 hover:bg-white/10 transition"
                            >
                                <X size={20} />
                            </button>

                            <nav className="flex flex-col gap-3 flex-1">
                                <NavItem to="/dashboard" label="Dashboard" icon={<LayoutDashboard size={18} />} onClick={closeMobileMenu} />
                                <NavItem to="/customers" label="Customers" icon={<Users size={18} />} onClick={closeMobileMenu} />
                                <NavItem to="/products" label="Products" icon={<ShoppingBag size={18} />} onClick={closeMobileMenu} />
                                <NavItem to="/orders" label="Orders" icon={<ShoppingCart size={18} />} onClick={closeMobileMenu} />
                            </nav>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-3 px-4 py-3 rounded-2xl
                bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white
                transition mt-6"
                            >
                                <LogOut size={17} />
                                Logout
                            </button>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1 p-5 md:p-12 pt-24 md:pt-12">

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="bg-zinc-950 border border-white/5 rounded-3xl
          p-6 md:p-10 min-h-[85vh] shadow-2xl"
                >
                    <Outlet />
                </motion.div>

            </main>
        </div>
    );
}

/* ================= NAV ITEM ================= */

function NavItem({
                     to,
                     label,
                     icon,
                     onClick
                 }: {
    to: string;
    label: string;
    icon: ReactNode;
    onClick?: () => void;
}) {
    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={({ isActive }) =>
                `
        flex items-center gap-3 relative px-4 py-3 rounded-2xl text-sm
        transition-all duration-300
        ${isActive
                    ? "bg-indigo-500/10 text-indigo-400 font-medium"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"}
        `
            }
        >
            {icon}
            {label}

            {/* Active Dot */}
            <span
                className={`absolute right-4 w-2 h-2 rounded-full
        ${({ isActive }: any) =>
                    isActive ? "bg-indigo-500" : "hidden"}
        `}
            />
        </NavLink>
    );
}