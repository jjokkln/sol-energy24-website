'use client';

import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { auftritt, einblenden, glied, gruppe } from '@/lib/motion/presets';
import {
    Building2, TrendingDown, Leaf, ShieldCheck,
    ArrowRight, CheckCircle2, Zap, BarChart3
} from 'lucide-react';
import { useRef } from 'react';

const benefits = [
    {
        icon: <TrendingDown className="w-8 h-8" />,
        title: "Betriebskosten senken",
        description: "Reduziere deine Stromkosten um bis zu 70%. Die Amortisation erfolgt oft schon nach 5-7 Jahren.",
        color: "from-emerald-500 to-teal-600"
    },
    {
        icon: <Leaf className="w-8 h-8" />,
        title: "ESG & Nachhaltigkeit",
        description: "Verbessere deine CO₂-Bilanz und erfülle ESG-Anforderungen. Ein klares Signal an Kunden und Partner.",
        color: "from-green-500 to-emerald-600"
    },
    {
        icon: <BarChart3 className="w-8 h-8" />,
        title: "Steuerliche Vorteile",
        description: "Profitiere von Sonderabschreibungen und steuerlichen Begünstigungen für gewerbliche PV-Anlagen.",
        color: "from-sky-500 to-blue-600"
    },
    {
        icon: <Zap className="w-8 h-8" />,
        title: "Energieunabhängigkeit",
        description: "Mach dich unabhängig von steigenden Strompreisen und sichere dir langfristig günstige Energie.",
        color: "from-amber-500 to-orange-600"
    },
    {
        icon: <ShieldCheck className="w-8 h-8" />,
        title: "Alles aus einer Hand",
        description: "Von der Planung über die Montage bis zur Netzanmeldung – wir kümmern uns um den gesamten Prozess.",
        color: "from-indigo-500 to-purple-600"
    },
    {
        icon: <Building2 className="w-8 h-8" />,
        title: "Maßgeschneiderte Lösungen",
        description: "Ob Lagerhalle, Bürogebäude oder Produktionsstätte – wir planen individuell nach deinen Anforderungen.",
        color: "from-rose-500 to-pink-600"
    }
];

const gewerbeVorteile = [
    "19% Mehrwertsteuer, als Vorsteuer erstattungsfähig",
    "Sonderabschreibungen möglich",
    "Individuelle Finanzierungsmodelle",
    "Kurze Amortisationszeiten",
    "Professionelle Projektplanung",
    "Eigenes Montageteam – keine Subunternehmer"
];



export default function GewerbePage() {
    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    // Parallax: image scrolls at 50% speed, creating the modern sticky effect
    const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow">

                {/* Hero Section with Parallax */}
                <section ref={heroRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
                    <motion.div
                        className="absolute inset-0 -top-[10%] -bottom-[10%]"
                        style={{ y: imageY }}
                    >
                        <Image
                            src="/gewerbe.jpg"
                            alt="Gewerbliche Solaranlage"
                            fill
                            className="object-cover"
                            priority
                        />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
                    <div className="relative z-10 container mx-auto px-4 text-center text-white py-20 pt-32">
                        <motion.span
                            {...auftritt()}
                            className="inline-block text-sm font-bold text-black uppercase tracking-wider mb-4"
                        >
                            Für Unternehmen
                        </motion.span>
                        <motion.h1
                            {...auftritt(1)}
                            className="text-4xl md:text-6xl font-bold mb-6"
                        >
                            Gewerbliche Solarlösungen
                        </motion.h1>
                        <motion.p
                            {...auftritt(2)}
                            className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-8"
                        >
                            Senke deine Betriebskosten nachhaltig. Wir realisieren maßgeschneiderte PV-Anlagen
                            für Lagerhallen, Produktionsstätten und Bürogebäude.
                        </motion.p>
                        <motion.div
                            {...auftritt(3)}
                        >
                            <Link
                                href="/konfigurator"
                                className="inline-flex items-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] font-bold px-8 py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] transition-all hover:scale-[1.02]"
                            >
                                Kostenlose Beratung anfragen
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* Benefits Grid */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                                Warum Solar für dein Unternehmen?
                            </h2>
                            <p className="text-black max-w-2xl mx-auto">
                                Eine Investition in Photovoltaik ist eine Investition in die Zukunft deines Unternehmens.
                            </p>
                        </div>

                        <motion.div
                            {...gruppe}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
                        >
                            {benefits.map((benefit, i) => (
                                <motion.div
                                    key={i}
                                    {...glied}
                                    className="relative bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow group"
                                >
                                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${benefit.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                                        {benefit.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-black mb-2">{benefit.title}</h3>
                                    <p className="text-black text-sm leading-relaxed">{benefit.description}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Advantages List */}
                <section className="py-20 bg-sky-50">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-bold text-black mb-6">
                                    Deine Vorteile auf einen Blick
                                </h2>
                                <ul className="space-y-4">
                                    {gewerbeVorteile.map((vorteil, i) => (
                                        <motion.li
                                            key={i}
                                            {...einblenden(i)}
                                            className="flex items-center gap-3"
                                        >
                                            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                            <span className="text-black font-medium">{vorteil}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                                <Image
                                    src="/gewerbe.jpg"
                                    alt="Gewerbliche Solaranlage"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Process */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold text-black mb-4">So läuft dein Gewerbeprojekt ab</h2>
                        <p className="text-black max-w-2xl mx-auto mb-16">
                            Von der ersten Beratung bis zur schlüsselfertigen Anlage – transparent und professionell.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                            {[
                                { step: "01", title: "Beratung", desc: "Kostenlose Vor-Ort-Besichtigung und Bedarfsanalyse" },
                                { step: "02", title: "Planung", desc: "Individuelle Anlagenplanung mit Wirtschaftlichkeitsberechnung" },
                                { step: "03", title: "Installation", desc: "Fachgerechte Montage durch unser eigenes Team" },
                                { step: "04", title: "Inbetriebnahme", desc: "Netzanmeldung, Monitoring-Einrichtung und Übergabe" }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    {...einblenden(i)}
                                    className="text-center"
                                >
                                    <div className="text-4xl font-bold text-amber-ink mb-3">{item.step}</div>
                                    <h3 className="text-lg font-bold text-black mb-2">{item.title}</h3>
                                    <p className="text-black text-sm">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section-navy py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                            Bereit für die Energiewende in deinem Unternehmen?
                        </h2>
                        <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                            Lass dich unverbindlich beraten. Wir berechnen die optimale Anlagengröße für dein Gebäude.
                        </p>
                        <Link
                            href="/konfigurator"
                            className="inline-flex items-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] font-bold px-8 py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] transition-all hover:scale-[1.02]"
                        >
                            Jetzt Gewerbe-Angebot anfragen
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
