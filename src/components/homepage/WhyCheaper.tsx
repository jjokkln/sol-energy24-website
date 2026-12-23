"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { aufklappen, einblenden } from '@/lib/motion/presets';
import { Users, Package, ArrowRight, ChevronDown } from 'lucide-react';
import { FREIGABEN } from '@/config/site';
import Link from 'next/link';

type Reason = {
    icon: React.ReactNode;
    title: string;
    description: string;
    highlight: string;
};

function ReasonCard({ reason, index }: { reason: Reason; index: number }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <motion.div
            {...einblenden(index)}
            className="card-base rounded-[0.5rem] p-8 md:p-10 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col"
            onClick={() => setIsExpanded(!isExpanded)}
        >
            <div className="flex flex-col">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-[0.5rem] bg-navy flex items-center justify-center text-white mb-6 shadow-md">
                    {reason.icon}
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-navy mb-3">
                    {reason.title}
                </h3>

                <div className="mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-[0.5rem] bg-pearl border border-[rgba(15,40,80,0.08)] text-xs md:text-sm font-semibold text-steel">
                        <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-amber rounded-full" />
                        {reason.highlight}
                    </div>
                </div>

                <AnimatePresence initial={false}>
                    {isExpanded && (
                        <motion.div
                            {...aufklappen}
                            className="overflow-hidden"
                        >
                            <p className="text-steel leading-relaxed mt-2 mb-4 pb-2">
                                {reason.description}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-[rgba(15,40,80,0.08)] text-navy font-medium text-sm md:text-base opacity-80 hover:opacity-100 transition-opacity">
                    <span>{isExpanded ? 'Weniger anzeigen' : 'Mehr erfahren'}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </div>
            </div>
        </motion.div>
    );
}

export function WhyCheaper() {
    const reasons: Reason[] = [
        {
            // Vorher stand hier „KI-gestützte Prozesse – bis zu 30 % weniger
            // Verwaltungskosten". Das ist Innensicht und weckt bei einer
            // Anlage auf dem eigenen Dach eher Misstrauen als Vertrauen.
            icon: <Users className="w-7 h-7 md:w-8 md:h-8" />,
            title: "Keine Vertriebsmaschine",
            description: "Wir zahlen keine Vertriebsprovisionen, unterhalten keine Showrooms und keine große Verwaltung. Du sprichst direkt mit dem Inhaber statt mit einem Callcenter – und bezahlst nicht die Struktur dahinter mit.",
            highlight: FREIGABEN.preisvorteil
                ? `${FREIGABEN.preisvorteil.von.toLocaleString('de-DE')} – ${FREIGABEN.preisvorteil.bis.toLocaleString('de-DE')} € günstiger bei gleicher Hardware`
                : "Kein Provisionsaufschlag auf deinen Preis",
        },
        {
            icon: <Package className="w-7 h-7 md:w-8 md:h-8" />,
            title: "Masseneinkauf",
            description: "Durch unsere hohen Abnahmemengen erhalten wir besonders günstige Einkaufspreise bei unseren Herstellern. Diese Preisvorteile bei Modulen, Wechselrichtern und Speichern geben wir direkt an unsere Kunden weiter.",
            highlight: "Günstigere Einkaufspreise durch Volumen",
        }
    ];

    return (
        <section className="section-pearl py-24 md:py-32">
            <div className="container mx-auto px-4">
                <motion.div
                    {...einblenden()}
                    className="text-center mb-16 md:mb-24"
                >
                    <p className="eyebrow mb-4">Warum wir günstiger sind</p>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy mb-4">
                        Warum sind wir <span className="heading-akzent">günstiger?</span>
                    </h2>
                    <p className="text-lg text-steel max-w-2xl mx-auto">
                        Dieselbe Hardware, dieselbe Montagequalität – ohne die Kosten, die bei den großen Anbietern mit im Angebot stecken.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto items-start">
                    {reasons.map((reason, index) => (
                        <ReasonCard key={index} reason={reason} index={index} />
                    ))}
                </div>

                <motion.div
                    {...einblenden(2)}
                    className="text-center mt-16 md:mt-24"
                >
                    <Link
                        href="/konfigurator"
                        data-cta="warum_guenstiger"
                        className="inline-flex items-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-black font-bold text-base px-8 py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] transition-all hover:scale-[1.02]"
                    >
                        Energie-Check starten
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
