"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="w-full relative">
      <HeroSection />
      <AboutSection />
      <FeaturedArtworks />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/images/hero.png"
          alt="Sika Akpaloo Textile Artwork"
          fill
          className="object-cover opacity-90"
          priority
        />
        <div className="absolute inset-0 bg-artovia-black/40 mix-blend-multiply" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center text-artovia-offwhite px-6 w-full max-w-4xl mx-auto"
      >
        <motion.h1
          initial={{ opacity: 0, letterSpacing: "-0.05em" }}
          animate={{ opacity: 1, letterSpacing: "0em" }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-6xl md:text-8xl font-black mb-4 uppercase tracking-tighter"
        >
          SIKA AKPALOO
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl md:text-3xl font-light mb-12 tracking-wide"
        >
          Textile Contemporary Artist
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/biography" className="w-full sm:w-auto px-8 py-4 bg-artovia-purple text-white font-semibold uppercase tracking-widest hover:bg-white hover:text-artovia-purple transition-colors duration-300">
            Découvrir l'artiste
          </Link>
          <Link href="/artists" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white text-white font-semibold uppercase tracking-widest hover:bg-white hover:text-artovia-black transition-colors duration-300">
            Explorer les artistes
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-artovia-offwhite max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[600px] w-full"
        >
          <Image
            src="/images/portrait.png"
            alt="Sika Akpaloo Portrait"
            fill
            className="object-cover shadow-2xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-artovia-purple mb-4">L'Artiste</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 text-artovia-black">
            L'Âme du Textile Africain
          </h3>
          <p className="text-lg text-artovia-black/70 mb-8 leading-relaxed">
            Sika Akpaloo tisse des histoires à travers ses œuvres. En utilisant des matériaux bruts
            et des techniques traditionnelles réinventées, elle explore l'identité, la culture
            et la contemporanéité africaine. Chaque fil raconte une histoire, chaque couleur est un sentiment.
          </p>
          <Link href="/biography" className="inline-block border-b-2 border-artovia-black pb-1 uppercase font-bold text-sm hover:text-artovia-purple hover:border-artovia-purple transition-colors">
            Lire la biographie complète
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedArtworks() {
  const artworks = [
    { id: 1, title: "Origines", technique: "Tissage et Acrylique", image: "/images/hero.png" },
    { id: 2, title: "Héritage", technique: "Coton brut et Indigo", image: "/images/portrait.png" }, // Reusing portrait temporarly as artwork
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-artovia-beige w-full">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-artovia-purple mb-4">Galerie</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-artovia-black">Œuvres Majeures</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/artworks" className="inline-block mt-4 md:mt-0 px-6 py-3 border border-artovia-black text-artovia-black font-semibold uppercase text-sm hover:bg-artovia-black hover:text-white transition-colors duration-300">
              Voir tout
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {artworks.map((art, index) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative h-[500px] w-full mb-6 overflow-hidden bg-artovia-black/5">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h4 className="text-2xl font-bold mb-2 group-hover:text-artovia-purple transition-colors">{art.title}</h4>
              <p className="text-artovia-black/60">{art.technique}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
