// src/pages/NotFound.tsx

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function NotFound() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-950 to-indigo-950 px-6">

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-6"
            >

                {/* 🔥 404 BIG NUMBER */}
                <h1 className="text-8xl md:text-9xl font-extrabold text-indigo-500 tracking-widest">
                    404
                </h1>

                {/* 📝 MESSAGE */}
                <div>
                    <h2 className="text-2xl md:text-3xl font-semibold text-white">
                        Page Not Found
                    </h2>

                    <p className="text-zinc-400 mt-2">
                        The page you are looking for does not exist or has been moved.
                    </p>
                </div>

                {/* 🚀 BUTTON */}
                <div className="flex justify-center gap-4">

                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition"
                    >
                        Go Back
                    </button>

                    <button
                        onClick={() => navigate("/")}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:opacity-90 transition"
                    >
                        Go Home
                    </button>

                </div>

            </motion.div>

        </div>
    );
}