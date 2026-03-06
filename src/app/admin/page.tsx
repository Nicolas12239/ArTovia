"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passcode, setPasscode] = useState("");
    const [error, setError] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (passcode === "SuperKara") {
            setIsAuthenticated(true);
            setError("");
        } else {
            setError("Code d'accès incorrect");
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="w-full min-h-screen pt-28 pb-32 px-6 flex items-center justify-center bg-artovia-black text-white">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-sm p-8 border border-white/20 bg-white/5 backdrop-blur-md"
                >
                    <h1 className="text-2xl font-black uppercase tracking-widest text-center mb-6">Accès Sécurisé Admin</h1>

                    <form onSubmit={handleLogin} className="flex flex-col gap-4">
                        <input
                            type="password"
                            placeholder="Code d'accès"
                            required
                            value={passcode}
                            onChange={(e) => setPasscode(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 focus:border-artovia-purple focus:outline-none transition-colors text-white placeholder-white/50 text-center uppercase tracking-widest"
                        />
                        {error && <p className="text-red-400 text-xs text-center uppercase tracking-widest">{error}</p>}

                        <button type="submit" className="w-full py-4 bg-artovia-purple text-white font-bold uppercase tracking-widest hover:bg-white hover:text-artovia-black transition-colors">
                            Déverrouiller
                        </button>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-artovia-offwhite pt-20">
            {/* Admin Sidebar */}
            <aside className="w-64 bg-artovia-black text-white py-12 px-8 fixed h-full z-10 border-r border-artovia-beige/20 flex flex-col justify-between">
                <div>
                    <h2 className="text-xl font-black uppercase tracking-widest text-artovia-purple mb-8">Admin</h2>
                    <nav className="flex flex-col gap-4 text-sm font-medium tracking-wide">
                        <button className="text-left text-artovia-purple pb-2 border-b border-artovia-purple/30">Tableau de bord</button>
                        <button className="text-left text-white/70 hover:text-white transition-colors">Artistes</button>
                        <button className="text-left text-white/70 hover:text-white transition-colors">Œuvres en attente</button>
                        <button className="text-left text-white/70 hover:text-white transition-colors">Abonnements</button>
                        <button className="text-left text-white/70 hover:text-white transition-colors">Transactions</button>
                    </nav>
                </div>
                <button
                    onClick={() => setIsAuthenticated(false)}
                    className="text-left text-sm text-red-400 uppercase tracking-widest hover:text-red-300 transition-colors"
                >
                    Verrouiller
                </button>
            </aside>

            {/* Admin Content */}
            <main className="flex-1 ml-64 p-12 bg-white min-h-[calc(100vh-80px)]">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h1 className="text-4xl font-black uppercase text-artovia-black">Interface Admin</h1>
                        <p className="text-artovia-black/60 font-medium mt-2">Bienvenue, Super Administrateur.</p>
                    </div>
                    <div className="px-4 py-2 bg-green-100 text-green-800 font-bold uppercase text-xs tracking-widest rounded-sm border border-green-200">
                        Système Opérationnel
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[{ label: "Artistes Actifs", value: 45 }, { label: "Œuvres en Attente", value: 12 }, { label: "Abonnements Premium", value: 18 }, { label: "Revenus (Mois)", value: "850k FCFA" }].map(stat => (
                        <div key={stat.label} className="bg-artovia-offwhite p-6 border border-artovia-beige/50">
                            <p className="text-xs font-bold text-artovia-black/50 uppercase tracking-widest mb-1">{stat.label}</p>
                            <p className="text-3xl font-black text-artovia-black">{stat.value}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-xl font-bold uppercase text-artovia-black mb-6 border-b pb-2">Œuvres à Valider</h3>
                        <div className="flex flex-col gap-4">
                            {[1, 2].map(i => (
                                <div key={i} className="flex justify-between items-center bg-white p-4 border border-artovia-beige/30 shadow-sm">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-artovia-beige rounded-sm"></div>
                                        <div>
                                            <p className="font-bold text-artovia-black">Sculpture Ancestrale</p>
                                            <p className="text-xs text-artovia-black/50 uppercase">Par: Ousmane Sow</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 text-xs font-bold uppercase">
                                        <button className="px-3 py-1 bg-green-600 text-white hover:bg-green-700">Approuver</button>
                                        <button className="px-3 py-1 bg-red-600 text-white hover:bg-red-700">Refuser</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold uppercase text-artovia-black mb-6 border-b pb-2">Derniers Artistes</h3>
                        <div className="flex flex-col gap-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex justify-between items-center bg-white p-4 border border-artovia-beige/30 shadow-sm">
                                    <div>
                                        <p className="font-bold text-artovia-black">Nouvel Artiste {i}</p>
                                        <p className="text-xs text-artovia-black/50 uppercase">Plan: Standard</p>
                                    </div>
                                    <button className="text-xs font-bold uppercase text-artovia-purple hover:underline">Gérer</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
