'use client';

import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { auftritt, einblenden, glied, gruppe } from '@/lib/motion/presets';
import {
    Search, ClipboardList, Wrench, Wifi, GraduationCap, ShieldCheck,
    ArrowRight, CheckCircle2
} from 'lucide-react';

const services = [
    {
        icon: <Search className="w-8 h-8" />,
        title: "Vor-Ort-Besichtigung & Dachprüfung",
        description: "Wir kommen persönlich zu dir, prüfen dein Dach auf Eignung und bewerten Ausrichtung, Neigung und Statik – kostenlos und unverbindlich.",
        quote: null,
    },
    {
        icon: <ClipboardList className="w-8 h-8" />,
        title: "Individuelle Planung",
        description: "Jede Anlage wird individuell auf deine Situation zugeschnitten: Verbrauch, Dachfläche, Budget und Zukunftspläne (E-Auto, Wärmepumpe) fließen in die Planung ein.",
        quote: null,
    },
    {
        icon: <Wrench className="w-8 h-8" />,
        title: "Installation durch eigenes Team",
        description: "Kein Subunternehmer – unsere eigenen, geschulten Handwerker führen die Montage durch. Sauber, schnell und professionell, meist innerhalb von 1-2 Tagen.",
        quote: null,
    },
    {
        icon: <Wifi className="w-8 h-8" />,
        title: "Netzanmeldung beim Netzbetreiber",
        description: "Wir übernehmen die komplette Netzanmeldung bei deinem lokalen Netzbetreiber – du musst dich um nichts kümmern.",
        quote: null,
    },
    {
        icon: <GraduationCap className="w-8 h-8" />,
        title: "Einweisung & Übergabe",
        description: "Nach der Installation erhältst du eine persönliche Einweisung: App-Setup, Monitoring-Erklärung und Tipps zur optimalen Nutzung deiner Anlage.",
        quote: null,
    },
    {
        icon: <ShieldCheck className="w-8 h-8" />,
        title: "Service & Garantie",
        description: "Auch nach der Installation sind wir für dich da. Bei Fragen oder Problemen erreichst du uns direkt – persönlich und ohne Warteschleife.",
        quote: null,
    }
];

const advantages = [
    "0% Mehrwertsteuer auf private PV-Anlagen",
    "Alles aus einer Hand – ein Ansprechpartner",
    "Eigenes Montageteam – keine Subunternehmer",
    "Regionale Nähe: Wir sind in 30 Minuten bei dir",
    "Persönliche Beratung durch Inhaber Daniel Rempe",
    "Geschulte Mitarbeiter"
];



export default function LeistungenPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow">

                {/* Hero */}
                <section className="section-pearl pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
                    <div className="container mx-auto px-4 text-center">
                        <motion.p
                            {...auftritt()}
                            className="eyebrow mb-4"
                        >
                            Unsere Leistungen
                        </motion.p>
                        <motion.h1
                            {...auftritt(1)}
                            className="font-heading text-3xl md:text-5xl font-bold text-navy mb-4"
                        >
                            Von der Beratung bis zur<br />
                            <span className="text-amber-titel">fertigen Anlage</span>
                        </motion.h1>
                        <motion.p
                            {...auftritt(2)}
                            className="text-base md:text-lg text-steel max-w-2xl mx-auto"
                        >
                            Wir begleiten dich durch den gesamten Prozess – persönlich, transparent und mit eigenem Team.
                            Dein regionaler Partner aus Dormagen.
                        </motion.p>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="section-white py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <p className="eyebrow mb-3">Unsere Leistungen</p>
                            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy">Alles aus einer Hand</h2>
                        </div>
                        <motion.div
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
                            {...gruppe}
                        >
                            {services.map((service, index) => (
                                <motion.div
                                    key={index}
                                    {...glied}
                                    className="group card-base rounded-[0.5rem] p-8 transition-all hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="w-16 h-16 rounded-[0.5rem] bg-navy flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                                    <p className="text-steel leading-relaxed mb-4">{service.description}</p>
                                    {service.quote && (
                                        <p className="text-sm text-steel italic border-l-2 border-amber/40 pl-3">
                                            {service.quote}
                                        </p>
                                    )}
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Advantages */}
                <section className="section-pearl py-20">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="text-center mb-12">
                            <p className="eyebrow mb-3">Deine Vorteile</p>
                            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy">
                                Warum Sol-Energy24?
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {advantages.map((advantage, index) => (
                                <motion.div
                                    key={index}
                                    {...einblenden(index)}
                                    className="flex items-center gap-3 card-base rounded-[0.5rem] p-4 transition-all"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-amber flex-shrink-0" />
                                    <span className="text-navy font-medium">{advantage}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section-navy py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
                            Bereit für deine eigene Solaranlage?
                        </h2>
                        <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
                            Lass dich unverbindlich beraten. Wir melden uns innerhalb von 24 Stunden bei dir.
                        </p>
                        <Link
                            href="/konfigurator"
                            className="inline-flex items-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] font-bold text-lg px-8 py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] hover:shadow-[0_6px_20px_rgba(232,160,32,0.40)] transition-all hover:scale-[1.02]"
                        >
                            Energie-Check starten
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
