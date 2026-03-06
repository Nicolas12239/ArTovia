"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function SubscriptionsPage() {
    const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

    const handleSubscribe = async (plan: string, priceAmount: number) => {
        setLoadingPlan(plan);
        try {
            // Simulate API call to custom yas/moov integration route
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ plan, amount: priceAmount })
            });
            const data = await response.json();

            if (data.success) {
                alert("Paiement initié avec succès. Redirection vers Yas/Moov pour confirmation...");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingPlan(null);
        }
    };

    const plans = [
        {
            name: "Essai",
            price: "Gratuit",
            amount: 0,
            period: "Pour 3 mois",
            features: ["Profil artiste basique", "Publication de 3 œuvres max", "Communauté Artovia"],
            buttonText: "Commencer l'essai",
            highlight: false
        },
        {
            name: "Standard",
            price: "5000",
            currency: "FCFA",
            amount: 5000,
            period: "Par mois",
            features: ["Profil artiste complet", "Publication illimitée d'œuvres", "Outils de vente intégrés", "Support prioritaire"],
            buttonText: "Choisir Standard",
            highlight: true
        },
        {
            name: "Premium",
            price: "10 000",
            currency: "FCFA",
            amount: 10000,
            period: "Par mois",
            features: ["Tous les avantages Standard", "Profil en tête de page", "Bannière promotionnelle", "Mise en avant dans la recherche"],
            buttonText: "Devenir Premium",
            highlight: false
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
                        Abonnements
                    </h1>
                    <p className="text-xl text-artovia-purple font-bold tracking-widest uppercase mb-6">
                        Monétisez votre Art
                    </p>
                    <p className="max-w-2xl mx-auto text-artovia-black/70">
                        Rejoignez Artovia pour présenter vos œuvres au monde. Choisissez le plan qui correspond le mieux à vos ambitions artistiques. Paiements sécurisés via Flooz, TMoney, Yas ou Moov.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className={`p-8 shadow-2xl relative ${plan.highlight
                                    ? "bg-artovia-black text-white border-t-8 border-artovia-purple scale-105 z-10"
                                    : "bg-white text-artovia-black border-t-8 border-artovia-beige"
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 right-0 bg-artovia-purple text-white text-xs font-bold uppercase tracking-widest px-4 py-2 translate-y-[-100%]">
                                    Populaire
                                </div>
                            )}

                            <h2 className={`text-2xl font-black uppercase tracking-widest mb-2 ${plan.highlight ? "text-white" : "text-artovia-black"}`}>
                                {plan.name}
                            </h2>
                            <div className="mb-8">
                                <span className={`text-5xl font-black ${plan.highlight ? "text-white" : "text-artovia-purple"}`}>
                                    {plan.price}
                                </span>
                                {plan.currency && <span className="text-xl font-bold ml-2">{plan.currency}</span>}
                                <div className={`mt-2 text-sm uppercase tracking-widest font-bold ${plan.highlight ? "text-white/60" : "text-artovia-black/40"}`}>
                                    {plan.period}
                                </div>
                            </div>

                            <ul className="space-y-4 mb-10">
                                {plan.features.map(feature => (
                                    <li key={feature} className="flex items-start gap-3 text-sm">
                                        <svg className={`shrink-0 mt-0.5 h-5 w-5 ${plan.highlight ? "text-artovia-purple" : "text-artovia-purple"}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className={plan.highlight ? "text-white/90" : "text-artovia-black/80"}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handleSubscribe(plan.name, plan.amount)}
                                disabled={loadingPlan === plan.name}
                                className={`w-full py-4 font-bold uppercase tracking-widest transition-colors ${plan.highlight
                                        ? "bg-artovia-purple text-white hover:bg-white hover:text-artovia-purple"
                                        : "bg-artovia-black text-white hover:bg-artovia-purple"
                                    }`}
                            >
                                {loadingPlan === plan.name ? "Redirection..." : plan.buttonText}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
