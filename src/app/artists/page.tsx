"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ArtistsDirectoryPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStyle, setSelectedStyle] = useState("Tous");

    const styles = ["Tous", "Tissage", "Peinture", "Sculpture", "Photographie"];

    const artists = [
        { id: 1, name: "Sika Akpaloo", country: "Togo", style: "Tissage", image: "/images/portrait.png" },
        { id: 2, name: "Kofi Anani", country: "Ghana", style: "Peinture", image: "/images/portrait.png" },
        { id: 3, name: "Amina Diop", country: "Sénégal", style: "Photographie", image: "/images/portrait.png" },
        { id: 4, name: "Ousmane Sow", country: "Côte d'Ivoire", style: "Sculpture", image: "/images/portrait.png" },
    ];

    const filteredArtists = artists.filter(artist => {
        const matchesSearch = artist.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStyle = selectedStyle === "Tous" || artist.style === selectedStyle;
        return matchesSearch && matchesStyle;
    });

    return (
        <div className="w-full pt-28 pb-32 px-6 md:px-12 bg-artovia-offwhite min-h-screen">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter text-artovia-black">
                        Artistes
                    </h1>
                    <p className="text-xl text-artovia-purple font-bold tracking-widest uppercase mb-12">
                        La Communauté Africaine
                    </p>

                    <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
                        <input
                            type="text"
                            placeholder="Rechercher un artiste..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-96 px-6 py-4 border border-artovia-beige text-artovia-black bg-white focus:outline-none focus:border-artovia-purple focus:ring-1 focus:ring-artovia-purple transition-all"
                        />

                        <div className="flex flex-wrap justify-center gap-2">
                            {styles.map(style => (
                                <button
                                    key={style}
                                    onClick={() => setSelectedStyle(style)}
                                    className={`px-6 py-4 border transition-colors uppercase text-sm font-bold tracking-widest ${selectedStyle === style
                                            ? "bg-artovia-black text-white border-artovia-black"
                                            : "bg-transparent text-artovia-black border-artovia-black/20 hover:border-artovia-black"
                                        }`}
                                >
                                    {style}
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredArtists.length > 0 ? (
                        filteredArtists.map((artist, index) => (
                            <motion.div
                                key={artist.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative h-[400px] w-full mb-4 overflow-hidden bg-artovia-beige shadow-lg">
                                    <Image
                                        src={artist.image}
                                        alt={artist.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-artovia-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                        <Link href={`/artists/${artist.id}`} className="w-full text-center py-3 bg-white text-artovia-black font-bold uppercase text-xs tracking-widest hover:bg-artovia-purple hover:text-white transition-colors">
                                            Voir Profil
                                        </Link>
                                    </div>
                                </div>
                                <h3 className="text-xl font-black text-artovia-black uppercase mb-1">{artist.name}</h3>
                                <p className="text-artovia-black/60 font-medium text-sm">{artist.style} • {artist.country}</p>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 text-artovia-black/50 text-xl font-light">
                            Aucun artiste trouvé pour cette recherche.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
