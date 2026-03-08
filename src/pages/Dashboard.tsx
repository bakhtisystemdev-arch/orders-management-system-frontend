// src/pages/Dashboard.tsx

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getStats } from "../api/stats.api.ts";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";

/* ================= TYPES ================= */

interface StatsResponse {
    revenue: number;
    orders: number;
    customers: number;
    revenueHistory: { date: string; amount: number }[];
    ordersHistory: { date: string; count: number }[];
    customersHistory: { date: string; count: number }[];
}

export default function Dashboard() {

    const { user } = useAuth();

    const [stats, setStats] = useState<StatsResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = async () => {
        try {
            const res = await getStats();
            setStats(res?.data?.data ?? null);
            setError(null);
        } catch (err: any) {
            if (err?.response?.status === 401) {
                setError("Unauthorized — Please login again.");
            } else {
                setError("Failed to load dashboard statistics.");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();

        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);

    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("fr-DZ", {
            style: "currency",
            currency: "DZD",
        }).format(value);

    if (loading) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <p className="text-indigo-400 animate-pulse text-sm md:text-lg">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    if (error || !stats) {
        return (
            <div className="flex h-[60vh] items-center justify-center text-red-400 text-sm md:text-lg">
                {error || "No dashboard data available"}
            </div>
        );
    }

    return (
        <div className="space-y-8 md:space-y-12">

            {/* ================= HEADER ================= */}

            <div className="px-2">
                <h1 className="text-2xl md:text-4xl font-bold break-words">
                    Welcome Back {user?.name || "Admin"} 👋
                </h1>

                <p className="text-zinc-400 mt-2 text-xs md:text-sm">
                    System analytics overview
                </p>
            </div>

            {/* ================= KPI CARDS ================= */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

                <StatCard
                    title="Revenue"
                    value={formatCurrency(stats.revenue)}
                    color="text-indigo-400"
                />

                <StatCard
                    title="Orders"
                    value={stats.orders?.toString() ?? "0"}
                    color="text-emerald-400"
                />

                <StatCard
                    title="Customers"
                    value={stats.customers?.toString() ?? "0"}
                    color="text-amber-400"
                />

            </div>

            {/* ================= CHARTS ================= */}

            <AnalyticsChart
                title="Revenue Growth"
                data={stats.revenueHistory || []}
                dataKey="amount"
                stroke="#6366f1"
                formatter={formatCurrency}
            />

            <AnalyticsChart
                title="Orders Growth"
                data={stats.ordersHistory || []}
                dataKey="count"
                stroke="#10b981"
            />

            <AnalyticsChart
                title="Customers Growth"
                data={stats.customersHistory || []}
                dataKey="count"
                stroke="#f59e0b"
            />

        </div>
    );
}

/* ===================================================== */
/* ================= STAT CARD ========================= */
/* ===================================================== */

function StatCard({
                      title,
                      value,
                      color,
                  }: {
    title: string;
    value: string;
    color: string;
}) {
    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 backdrop-blur-2xl rounded-3xl p-4 md:p-6 border border-white/10 shadow-xl"
        >
            <h3 className="text-xs md:text-sm uppercase text-zinc-400 tracking-wide">
                {title}
            </h3>

            <p className={`text-xl md:text-3xl font-bold mt-3 ${color} break-words`}>
                {value}
            </p>
        </motion.div>
    );
}

/* ===================================================== */
/* ================= CHART ============================= */
/* ===================================================== */

function AnalyticsChart({
                            title,
                            data,
                            dataKey,
                            stroke,
                            formatter,
                        }: {
    title: string;
    data: any[];
    dataKey: string;
    stroke: string;
    formatter?: (value: number) => string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 backdrop-blur-3xl rounded-3xl p-4 md:p-8 border border-white/10"
        >
            <h2 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">
                {title}
            </h2>

            <div className="h-[220px] md:h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#ffffff10"
                        />

                        <XAxis
                            dataKey="date"
                            stroke="#888"
                            tick={{ fill: "#888", fontSize: 10 }}
                        />

                        <YAxis
                            stroke="#888"
                            tick={{ fill: "#888", fontSize: 10 }}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#111",
                                borderRadius: "16px",
                                border: "1px solid #222",
                                fontSize: "12px",
                            }}
                            formatter={(value: number) =>
                                formatter ? formatter(value) : value
                            }
                        />

                        <Line
                            type="monotone"
                            dataKey={dataKey}
                            stroke={stroke}
                            strokeWidth={3}
                            dot={{ r: 3 }}
                            activeDot={{ r: 6 }}
                        />

                    </LineChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}