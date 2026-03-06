"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Connect to actual API in next step
        console.log("Login with", email, password);
    };

    return (
        <div className="w-full min-h-screen pt-28 pb-32 px-6 flex items-center justify-center bg-artovia-offwhite">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md bg-white p-10 shadow-2xl border-t-8 border-artovia-purple"
            >
                <h1 className="text-3xl font-black mb-2 uppercase tracking-tight text-center text-artovia-black">Connexion</h1>
                <p className="text-sm text-center text-artovia-black/60 mb-8 uppercase tracking-widest">Portail Artiste & Admin</p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Mot de passe</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </div>

                    <button type="submit" className="w-full py-4 bg-artovia-black text-white font-bold uppercase tracking-widest hover:bg-artovia-purple transition-colors mt-2">
                        Se connecter
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-artovia-beige/30 text-center text-sm text-artovia-black/60">
                    Vous n'avez pas de compte ?{" "}
                    <Link href="/register" className="font-bold text-artovia-purple hover:underline uppercase tracking-wide">
                        Rejoindre Artovia
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
