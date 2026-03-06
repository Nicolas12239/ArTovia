import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Artovia | SIKA AKPALOO",
  description: "Textile Contemporary Artist - Explore the immersive art universe of Sika Akpaloo and other contemporary African artists.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col antialiased bg-artovia-offwhite text-artovia-black selection:bg-artovia-purple selection:text-artovia-offwhite`}>
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Navbar() {
  return (
    <header className="fixed w-full top-0 z-50 bg-artovia-offwhite/80 backdrop-blur-md border-b justify-between border-artovia-beige/30 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter uppercase">
          ARTOVIA
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="/" className="hover:text-artovia-purple transition-colors">Accueil</Link>
          <Link href="/biography" className="hover:text-artovia-purple transition-colors">L'Artiste</Link>
          <Link href="/artworks" className="hover:text-artovia-purple transition-colors">Œuvres</Link>
          <Link href="/artists" className="hover:text-artovia-purple transition-colors">Marketplace</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-artovia-purple transition-colors">Connexion</Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-artovia-black text-artovia-offwhite py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold tracking-tighter uppercase mb-4">ARTOVIA</h3>
          <p className="text-artovia-offwhite/70 text-sm max-w-sm">
            Plateforme artistique de promotion et de vente d'œuvres de SIKA AKPALOO et d'artistes africains contemporains.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="font-bold mb-2">Navigation</h4>
          <Link href="/biography" className="text-sm text-artovia-offwhite/70 hover:text-white transition-colors">Biographie</Link>
          <Link href="/artworks" className="text-sm text-artovia-offwhite/70 hover:text-white transition-colors">Galerie</Link>
          <Link href="/artists" className="text-sm text-artovia-offwhite/70 hover:text-white transition-colors">Artistes</Link>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="font-bold mb-2">Contact</h4>
          <a href="mailto:contact@artovia.com" className="text-sm text-artovia-offwhite/70 hover:text-white transition-colors">contact@artovia.com</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-artovia-offwhite/10 text-center text-sm text-artovia-offwhite/50">
        &copy; {new Date().getFullYear()} Artovia. Tous droits réservés.
      </div>
    </footer>
  );
}
