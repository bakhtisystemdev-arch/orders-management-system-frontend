// src/components/PremiumLoader.tsx

import { motion } from "framer-motion";

const PremiumLoader = () => {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden px-6">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-indigo-950" />

            {/* Glow Effects */}
            <div className="absolute w-[60vw] h-[60vw] max-w-[600px] bg-indigo-700/20 blur-[200px] -top-40 -left-40" />
            <div className="absolute w-[50vw] h-[50vw] max-w-[500px] bg-purple-700/20 blur-[180px] -bottom-40 -right-40" />

            {/* Noise Texture */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,_rgba(255,255,255,0.12)_1px,_transparent_1px)] bg-[size:20px_20px]" />

            {/* ===================== */}
            {/* Glass Container */}
            {/* ===================== */}

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 backdrop-blur-3xl bg-white/5 rounded-3xl shadow-2xl
        w-full max-w-[450px] md:max-w-[500px] p-8 md:p-14"
            >

                {/* Logo */}
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl md:text-4xl font-extrabold tracking-widest text-white text-center"
                >
                    SYSTEMA<span className="text-indigo-500">.</span>
                </motion.h1>

                {/* Animated Line */}
                <motion.div
                    className="h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-5 rounded-full"
                    animate={{ width: ["30%", "70%", "30%"] }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                <p className="text-zinc-400 text-sm md:text-base text-center mt-6">
                    Elevating Performance...
                </p>

                {/* ===================== */}
                {/* Loader Section */}
                {/* ===================== */}

                <div className="mt-10 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">

                    <div className="flex justify-between items-center mb-4">
            <span className="text-xs uppercase text-zinc-500 tracking-widest">
              System Status
            </span>

                        <motion.span
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ repeat: Infinity, duration: 1.2 }}
                            className="text-green-400 text-xs font-semibold"
                        >
                            ● Online
                        </motion.span>
                    </div>

                    {/* Animated Progress */}
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            animate={{
                                width: ["0%", "40%", "70%", "100%", "0%"]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        />
                    </div>

                    {/* Animated Percentage */}
                    <motion.div
                        className="mt-4 flex justify-between text-xs text-zinc-500"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <span>Initializing Modules</span>

                        <motion.span
                            animate={{
                                innerText: [0, 32, 58, 84, 100]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity
                            }}
                            className="text-indigo-400 font-semibold"
                        >
                            0%
                        </motion.span>
                    </motion.div>

                    {/* Shimmer Effect */}
                    <motion.div
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        animate={{
                            backgroundPosition: ["200% 0", "-200% 0"]
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        style={{
                            background:
                                "linear-gradient(120deg, transparent, rgba(255,255,255,0.05), transparent)",
                            backgroundSize: "200% 100%"
                        }}
                    />

                </div>

            </motion.div>
        </div>
    );
};

export default PremiumLoader;