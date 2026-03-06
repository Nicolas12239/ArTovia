"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function NewArtworkPage() {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        technique: "",
        dimensions: "",
        price: "",
        year: new Date().getFullYear().toString()
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Submit artwork", formData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-3xl">
            <h1 className="text-3xl font-black uppercase text-artovia-black mb-8 border-b pb-4">Ajouter une Œuvre</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Titre de l'œuvre</label>
                    <input
                        type="text" name="title" required onChange={handleChange} value={formData.title}
                        className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                    />
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Description / Concept</label>
                    <textarea
                        name="description" required rows={4} onChange={handleChange} value={formData.description}
                        className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black resize-none"
                    ></textarea>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Technique / Matériaux</label>
                        <input
                            type="text" name="technique" required onChange={handleChange} value={formData.technique} placeholder="Ex: Acrylique sur toile"
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Dimensions (cm)</label>
                        <input
                            type="text" name="dimensions" required onChange={handleChange} value={formData.dimensions} placeholder="Ex: 100 x 120"
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Prix (FCFA)</label>
                        <input
                            type="number" name="price" required onChange={handleChange} value={formData.price}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                        <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Année de création</label>
                        <input
                            type="number" name="year" required onChange={handleChange} value={formData.year}
                            className="w-full px-4 py-3 bg-artovia-offwhite border border-transparent focus:border-artovia-purple focus:outline-none transition-colors text-artovia-black"
                        />
                    </motion.div>
                </div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="border-t pt-8">
                    <label className="block text-xs font-bold text-artovia-black uppercase tracking-widest mb-2">Images de l'œuvre</label>
                    <div className="w-full h-40 border-2 border-dashed border-artovia-black/20 bg-artovia-offwhite flex items-center justify-center text-artovia-black/50 hover:bg-artovia-purple/5 hover:border-artovia-purple transition-colors cursor-pointer">
                        <div className="text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            <span className="text-sm font-semibold uppercase tracking-wider">Cliquez pour ajouter des images</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-4">
                    <button type="submit" className="px-8 py-4 bg-artovia-black text-white font-bold uppercase tracking-widest hover:bg-artovia-purple transition-colors">
                        Publier l'œuvre
                    </button>
                </motion.div>
            </form>
        </div>
    );
}
