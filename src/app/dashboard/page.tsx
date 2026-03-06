import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Tableau de bord | Artovia",
};

export default function DashboardOverview() {
    const stats = [
        { label: "Ventes Totales", value: "350 000 FCFA" },
        { label: "Œuvres en ligne", value: "12" },
        { label: "Vues Profil", value: "348" },
        { label: "Abonnement", value: "Standard" },
    ];

    return (
        <div>
            <h1 className="text-3xl font-black uppercase text-artovia-black mb-8">Vue d'ensemble</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map(stat => (
                    <div key={stat.label} className="bg-artovia-offwhite p-6 border border-artovia-beige/50 border-l-4 border-l-artovia-purple">
                        <p className="text-xs font-bold text-artovia-black/50 uppercase tracking-widest mb-1">{stat.label}</p>
                        <p className="text-2xl font-black text-artovia-black">{stat.value}</p>
                    </div>
                ))}
            </div>

            <h2 className="text-xl font-bold uppercase text-artovia-black mb-6 border-b pb-2">Activité Récente</h2>
            <div className="bg-white border border-artovia-beige/30 p-8 rounded-sm shadow-sm">
                <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0 text-sm">
                    <div className="flex gap-4 items-center">
                        <div className="w-2 h-2 rounded-full bg-artovia-purple"></div>
                        <span className="font-semibold text-artovia-black">Nouvelle vente</span>
                        <span className="text-gray-500">"Origines Tissées" a été vendu</span>
                    </div>
                    <span className="text-gray-400">Il y a 2 jours</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0 text-sm">
                    <div className="flex gap-4 items-center">
                        <div className="w-2 h-2 rounded-full bg-artovia-black"></div>
                        <span className="font-semibold text-artovia-black">Nouvelle œuvre publiée</span>
                        <span className="text-gray-500">"Le Souffle de l'Indigo" est en ligne</span>
                    </div>
                    <span className="text-gray-400">Il y a 1 semaine</span>
                </div>
            </div>
        </div>
    );
}
