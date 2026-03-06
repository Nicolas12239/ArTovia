"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function BiographyPage() {
    return (
        <div className="w-full pt-28 pb-24 px-6 md:px-12 bg-artovia-offwhite min-h-screen">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter text-artovia-black">
                        Biographie
                    </h1>
                    <p className="text-xl text-artovia-purple font-bold tracking-widest uppercase">
                        Sika Akpaloo
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="prose prose-lg text-artovia-black/80 font-serif leading-relaxed"
                    >
                        <p className="mb-6 font-bold text-xl text-artovia-black">
                            Originaire de Lomé, Sika Akpaloo s'est imposée comme l'une des figures majeures de l'art textile contemporain en Afrique de l'Ouest.
                        </p>
                        <p className="mb-6">
                            Son travail explore la tension entre tradition et modernité, utilisant des matériaux locaux tels que le coton tissé à la main, l'indigo et des fibres naturelles. Ses créations sont des toiles où s'entremêlent l'histoire de ses ancêtres et les interrogations de la société actuelle.
                        </p>
                        <p className="mb-6">
                            Diplômée des Beaux-Arts, elle a parcouru l'Afrique pour étudier les différentes techniques de tissage, de la teinture végétale au métier à tisser traditionnel. Cette quête l'a conduite à développer une approche unique, qu'elle qualifie de "sculpture textile".
                        </p>
                        <p>
                            Ses œuvres ont été exposées dans diverses galeries renommées à Dakar, Paris et New York. Aujourd'hui, elle se consacre non seulement à son art, mais aussi à la promotion de la nouvelle génération d'artistes africains via sa plateforme Artovia.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col gap-12"
                    >
                        <div className="relative h-[600px] w-full shadow-xl">
                            <Image
                                src="/images/portrait.png"
                                alt="Sika Akpaloo in her studio"
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="bg-artovia-beige p-8 border-l-4 border-artovia-purple">
                            <h3 className="text-xl font-bold uppercase mb-4 text-artovia-black">Expositions Majeures</h3>
                            <ul className="space-y-4 text-artovia-black/70">
                                <li className="flex justify-between border-b border-artovia-black/10 pb-2">
                                    <span className="font-semibold">Fils du Temps (Solo)</span>
                                    <span>Dakar, 2024</span>
                                </li>
                                <li className="flex justify-between border-b border-artovia-black/10 pb-2">
                                    <span className="font-semibold">Biennale d'Art Contemporain</span>
                                    <span>Lomé, 2023</span>
                                </li>
                                <li className="flex justify-between border-b border-artovia-black/10 pb-2">
                                    <span className="font-semibold">Textile Horizons</span>
                                    <span>Paris, 2022</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
