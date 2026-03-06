"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const links = [
        { name: "Vue d'ensemble", href: "/dashboard" },
        { name: "Mes Œuvres", href: "/dashboard/artworks" },
        { name: "Ajouter une Œuvre", href: "/dashboard/artworks/new" },
        { name: "Mon Profil", href: "/dashboard/profile" },
        { name: "Abonnement", href: "/dashboard/subscription" },
    ];

    return (
        <div className="flex min-h-screen bg-artovia-offwhite pt-20">
            {/* Sidebar */}
            <aside className="w-64 bg-artovia-black text-artovia-offwhite fixed h-full z-10 border-r border-artovia-beige/20">
                <div className="p-8">
                    <p className="text-xs font-bold uppercase tracking-widest text-artovia-purple mb-8">Espace Artiste</p>
                    <nav className="flex flex-col gap-2">
                        {links.map(link => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-3 rounded-md transition-colors text-sm font-medium ${isActive
                                            ? "bg-artovia-purple text-white"
                                            : "text-artovia-offwhite/70 hover:bg-white/10 hover:text-white"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="absolute bottom-24 w-full p-8 border-t border-white/10">
                    <button className="flex items-center gap-3 text-sm text-artovia-offwhite/70 hover:text-white transition-colors w-full">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        Déconnexion
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-10 bg-white min-h-[calc(100vh-80px)]">
                {children}
            </main>
        </div>
    );
}
