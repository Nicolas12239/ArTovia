"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
        artistName: "",
        email: "",
        password: "",
        phone: "",
        country: "",
        style: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Connect to actual API in next step
        console.log("Register with", formData);
    };

    return (
        <div className="w-full min-h-screen pt-28 pb-32 px-6 flex items-center justify-center bg-artovia-offwhite">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-2xl bg-white p-10 shadow-2xl border-t-8 border-artovia-purple"
            >
                <h1 className="text-3xl font-black mb-2 uppercase tracking-tight text-center text-artovia-black">Inscription Artiste</h1>
                <p className="text-sm text-center text-artovia-black/60 mb-8 uppercase tracking-widest">Rejoignez la communauté Artovia</p>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-1 md:col-span-2">
                        <p className="text-xs font-bold text-artovia-purple uppercase tracking-widest border-b pb-2 mb-4">Informations Personnelles</p>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Nom complet</label>
                        <input
                            type="text" name="name" required onChange={handleChange}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Email</label>
                        <input
                            type="email" name="email" required onChange={handleChange}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Mot de passe</label>
                        <input
                            type="password" name="password" required onChange={handleChange}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Téléphone</label>
                        <input
                            type="tel" name="phone" required onChange={handleChange}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </div>

                    <div className="col-span-1 md:col-span-2 mt-4">
                        <p className="text-xs font-bold text-artovia-purple uppercase tracking-widest border-b pb-2 mb-4">Profil Artistique</p>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Nom d'artiste</label>
                        <input
                            type="text" name="artistName" required onChange={handleChange}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Pays</label>
                        <input
                            type="text" name="country" required onChange={handleChange}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Style Artistique</label>
                        <select
                            name="style" required onChange={handleChange}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        >
                            <option value="">Sélectionnez un style</option>
                            <option value="Tissage">Tissage</option>
                            <option value="Peinture">Peinture</option>
                            <option value="Sculpture">Sculpture</option>
                            <option value="Photographie">Photographie</option>
                            <option value="Design Digital">Design Digital</option>
                        </select>
                    </div>

                    <div className="col-span-1 md:col-span-2 mt-4">
                        <button type="submit" className="w-full py-4 bg-artovia-black text-white font-bold uppercase tracking-widest hover:bg-artovia-purple transition-colors">
                            Créer mon compte artiste
                        </button>
                    </div>
                </form>

                <div className="mt-8 pt-8 border-t border-artovia-beige/30 text-center text-sm text-artovia-black/60">
                    Déjà inscrit ?{" "}
                    <Link href="/login" className="font-bold text-artovia-purple hover:underline uppercase tracking-wide">
                        Connectez-vous
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
