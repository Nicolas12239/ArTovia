"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ArtworksPage() {
    const artworks = [
        {
            id: 1,
            title: "Origines tissées",
            dimension: "150 x 200 cm",
            technique: "Tissage et Acrylique sur coton brut",
            year: "2024",
            description: "Une exploration profonde des racines textiles africaines, mélangeant couleurs terreuses et le violet emblématique.",
            price: "150 000 FCFA",
            image: "/images/hero.png"
        },
        {
            id: 2,
            title: "Le Souffle de l'Indigo",
            dimension: "120 x 180 cm",
            technique: "Teinture naturelle et broderie",
            year: "2023",
            description: "Inspirée par les nuits étoilées de Lomé, cette pièce capture l'essence de la teinture indigo.",
            price: "125 000 FCFA",
            image: "/images/portrait.png" // using placeholder since we only generated 2 images mapping logic
        },
        {
            id: 3,
            title: "Héritage Textile",
            dimension: "200 x 250 cm",
            technique: "Technique mixte",
            year: "2024",
            description: "Célébration des femmes tisserandes, cette œuvre monumentale intègre des fibres recyclées.",
            price: "250 000 FCFA",
            image: "/images/hero.png"
        }
    ];

    return (
        <div className="w-full pt-28 pb-32 px-6 md:px-12 bg-artovia-offwhite min-h-screen">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter text-artovia-black">
                        Galerie d'Œuvres
                    </h1>
                    <p className="text-xl text-artovia-purple font-bold tracking-widest uppercase">
                        Collection Sika Akpaloo
                    </p>
                </motion.div>

                <div className="flex flex-col gap-24">
                    {artworks.map((art, index) => (
                        <motion.div
                            key={art.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
                        >
                            <div className="w-full md:w-1/2 relative h-[500px] shadow-2xl overflow-hidden group">
                                <Image
                                    src={art.image}
                                    alt={art.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="w-full md:w-1/2 flex flex-col justify-center">
                                <span className="text-artovia-black/50 font-bold tracking-widest text-sm mb-2">{art.year}</span>
                                <h2 className="text-4xl font-black text-artovia-black mb-4 uppercase">{art.title}</h2>
                                <div className="bg-artovia-black h-[2px] w-12 mb-6"></div>

                                <p className="text-lg text-artovia-black/70 mb-6 leading-relaxed">
                                    {art.description}
                                </p>

                                <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
                                    <div>
                                        <span className="block font-bold text-artovia-black uppercase">Dimensions</span>
                                        <span className="text-artovia-black/60">{art.dimension}</span>
                                    </div>
                                    <div>
                                        <span className="block font-bold text-artovia-black uppercase">Technique</span>
                                        <span className="text-artovia-black/60">{art.technique}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row sm:items-center gap-6 mt-4">
                                    <span className="text-3xl font-bold text-artovia-purple shrink-0">{art.price}</span>
                                    <button className="w-full sm:w-auto px-8 py-4 bg-artovia-black text-white font-bold uppercase tracking-widest hover:bg-artovia-purple transition-colors duration-300">
                                        Acheter l'Œuvre
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
