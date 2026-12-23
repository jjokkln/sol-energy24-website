'use client';

import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { auftritt, einblenden, glied, gruppe } from '@/lib/motion/presets';
import {
    Percent, Banknote, FileText, PiggyBank,
    ArrowRight, CheckCircle2, Zap, Building2, CreditCard
} from 'lucide-react';

const foerderungen = [
    {
        icon: <Percent className="w-7 h-7" />,
        title: "0% Mehrwertsteuer auf PV-Anlagen",
        description: "Seit 2023 gilt für Solarmodule, Wechselrichter, Stromspeicher und die zugehörige Installation auf oder an Wohngebäuden eine Umsatzsteuer von 0%. Das senkt deine Investitionskosten erheblich. Unternehmen zahlen 19% und holen sie sich als Vorsteuer zurück.",
        highlight: "Für Privathaushalte",
    },
    {
        icon: <FileText className="w-7 h-7" />,
        title: "KfW-Förderkredite",
        description: "Die KfW bietet zinsgünstige Kredite für Photovoltaik-Anlagen und Batteriespeicher. Bis zu 150.000 € Kreditvolumen mit attraktiven Konditionen.",
        highlight: "Günstige Zinsen",
    },
    {
        icon: <PiggyBank className="w-7 h-7" />,
        title: "Steuerbefreiung für Privatanlagen",
        description: "Einnahmen aus PV-Anlagen bis 30 kWp auf Einfamilienhäusern sind seit 2023 komplett einkommensteuerfrei. Keine Gewerbeanmeldung nötig.",
        highlight: "Steuerfrei",
    }
];

const steuerVorteile = [
    {
        titel: "Privatpersonen",
        icon: <Zap className="w-6 h-6" />,
        vorteile: [
            "0% Mehrwertsteuer auf PV-Anlagen und Speicher",
            "Komplette Einkommensteuerbefreiung (bis 30 kWp)",
            "Keine Gewerbeanmeldung erforderlich"
        ]
    },
    {
        titel: "Unternehmen",
        icon: <Building2 className="w-6 h-6" />,
        vorteile: [
            "19% Mehrwertsteuer, als Vorsteuer erstattungsfähig",
            "Sonderabschreibung nach §7g EStG für kleine und mittlere Betriebe möglich",
            "Lineare Abschreibung über 20 Jahre",
            "Investitionsabzugsbetrag (IAB) nutzbar",
            "Betriebsausgabenabzug"
        ]
    }
];

const finanzierungsOptionen = [
    {
        icon: <FileText className="w-6 h-6" />,
        title: "KfW-Kredit",
        desc: "Zinsgünstige Förderkredite der KfW-Bank mit attraktiven Konditionen und langen Laufzeiten.",
        highlight: "Lange Laufzeiten",
    },
    {
        icon: <Banknote className="w-6 h-6" />,
        title: "Solarkredit",
        desc: "Spezielle Solarkredite von Partnerbanken, die auf die Besonderheiten von PV-Anlagen abgestimmt sind.",
        highlight: "Flexible Laufzeiten",
    },
    {
        icon: <CreditCard className="w-6 h-6" />,
        title: "Ratenzahlung",
        desc: "Bequeme Ratenzahlung direkt über Sol-Energy24 – ohne Bank und ohne Papierkram.",
        highlight: "Einfach & unkompliziert",
    }
];



export default function FoerderungPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow">

                {/* Hero */}
                <section className="section-pearl pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
                    <div className="container mx-auto px-4 text-center">
                        <motion.span
                            {...auftritt()}
                            className="eyebrow mb-4 inline-block"
                        >
                            Maximal profitieren
                        </motion.span>
                        <motion.h1
                            {...auftritt(1)}
                            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4 leading-tight"
                        >
                            Fördermittel &amp;{' '}
                            <span className="text-amber-titel">Finanzierung</span>
                        </motion.h1>
                        <motion.p
                            {...auftritt(2)}
                            className="text-base md:text-xl text-steel max-w-2xl mx-auto leading-relaxed"
                        >
                            Nutze alle verfügbaren Förderungen und Steuervergünstigungen
                            für deine Solaranlage. Wir beraten dich kostenlos.
                        </motion.p>
                    </div>
                </section>

                {/* MwSt Hinweis */}
                <section className="section-navy py-8 md:py-12">
                    <div className="container mx-auto px-4 max-w-4xl text-center">
                        <h3 className="text-xl font-bold text-white mb-4">Wichtiger Hinweis zur Mehrwertsteuer (MwSt.)</h3>
                        <p className="text-white/70 mb-6">
                            Bitte beachte die unterschiedlichen steuerlichen Regelungen seit Januar 2023:
                        </p>
                        <div className="flex flex-col md:flex-row justify-center gap-6 text-left">
                            <div className="flex-1 bg-white/10 border border-white/20 rounded-[0.5rem] p-4">
                                <span className="block font-bold text-amber mb-2">☀️ Photovoltaik &amp; Speicher</span>
                                <span className="text-2xl font-bold text-white">0% MwSt.</span>
                                <p className="text-sm text-white/70 mt-2">Dank Nullsteuersatz nach § 12 Abs. 3 UStG für private PV-Anlagen.</p>
                            </div>
                            <div className="flex-1 bg-white/10 border border-white/20 rounded-[0.5rem] p-4">
                                <span className="block font-bold text-white/80 mb-2">🚗 Wallboxen &amp; Zubehör</span>
                                <span className="text-2xl font-bold text-white">19% MwSt.</span>
                                <p className="text-sm text-white/70 mt-2">Wallboxen fallen nicht unter den Nullsteuersatz und werden regulär besteuert.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Förderungen Grid */}
                <section className="section-pearl py-14 md:py-20">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-10 md:mb-16">
                            <p className="eyebrow mb-3">Förderungen</p>
                            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-3 md:mb-4">
                                Aktuelle Förderungen im Überblick
                            </h2>
                            <p className="text-steel max-w-2xl mx-auto text-sm md:text-base">
                                Diese Förderungen und Vergünstigungen stehen dir aktuell zur Verfügung.
                            </p>
                        </div>

                        <motion.div
                            {...gruppe}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 max-w-5xl mx-auto"
                        >
                            {foerderungen.map((item, i) => (
                                <motion.div
                                    key={i}
                                    {...glied}
                                    className="card-base rounded-[0.5rem] p-5 md:p-8 transition-all group hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="flex items-start gap-3 md:gap-4">
                                        <div className="inline-flex p-2.5 md:p-3 rounded-[0.5rem] bg-navy text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                                            {item.icon}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <span className="text-xs font-bold text-amber-ink uppercase tracking-wider">{item.highlight}</span>
                                            <h3 className="text-base md:text-lg font-bold text-navy mt-1 mb-2 leading-snug">{item.title}</h3>
                                            <p className="text-steel text-sm leading-relaxed">{item.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Steuerliche Vorteile */}
                <section className="section-white py-14 md:py-20">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-10 md:mb-16">
                            <p className="eyebrow mb-3">Steuervorteile</p>
                            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy mb-3 md:mb-4">Steuerliche Vorteile</h2>
                            <p className="text-steel max-w-2xl mx-auto text-sm md:text-base">
                                Ob privat oder gewerblich – eine Solaranlage bietet erhebliche steuerliche Vorteile.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 max-w-4xl mx-auto">
                            {steuerVorteile.map((bereich, i) => (
                                <motion.div
                                    key={i}
                                    {...einblenden(i)}
                                    className="card-base rounded-[0.5rem] p-5 md:p-8 transition-all"
                                >
                                    <div className="flex items-center gap-3 mb-5 md:mb-6">
                                        <div className="p-2 bg-navy text-white rounded-[0.5rem]">
                                            {bereich.icon}
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold text-navy">{bereich.titel}</h3>
                                    </div>
                                    <ul className="space-y-3">
                                        {bereich.vorteile.map((v, j) => (
                                            <li key={j} className="flex items-start gap-3">
                                                <CheckCircle2 className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" />
                                                <span className="text-steel text-sm leading-relaxed">{v}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                        <p className="mx-auto mt-6 max-w-4xl text-center text-xs leading-relaxed text-steel">
                            Allgemeine Hinweise, keine Steuerberatung. Was in deinem Fall gilt, klärst du am besten mit
                            deinem Steuerberater.
                        </p>
                    </div>
                </section>

                {/* Finanzierung */}
                <section className="section-pearl py-14 md:py-20">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
                            <p className="eyebrow mb-3">Finanzierung</p>
                            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy mb-3 md:mb-4 leading-tight">
                                Deine Finanzierungs&shy;möglichkeiten
                            </h2>
                            <p className="text-steel text-sm md:text-base">
                                Auch ohne Eigenkapital ist der Umstieg auf Solar möglich. Wir beraten dich zu allen Optionen.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
                            {finanzierungsOptionen.map((item, i) => (
                                <motion.div
                                    key={i}
                                    {...einblenden(i)}
                                    className="card-base rounded-[0.5rem] p-5 md:p-8 text-center transition-all hover:-translate-y-1 hover:shadow-lg group"
                                >
                                    <div className="inline-flex p-3 rounded-[0.5rem] bg-navy text-white mb-4 group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <span className="text-xs font-bold text-amber-ink uppercase tracking-wider block mb-2">{item.highlight}</span>
                                    <h3 className="text-base md:text-lg font-bold text-navy mb-3">{item.title}</h3>
                                    <p className="text-steel text-sm leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section-navy py-12 md:py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 leading-tight">
                            Wir beraten dich kostenlos<br className="sm:hidden" /> zu Fördermitteln
                        </h2>
                        <p className="text-white/70 mb-6 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                            Welche Förderungen und Finanzierungsmöglichkeiten passen am besten zu deiner Situation?
                            Lass dich unverbindlich beraten.
                        </p>
                        <Link
                            href="/konfigurator?start=waermepumpe"
                            className="inline-flex items-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] font-bold px-6 md:px-8 py-3.5 md:py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] hover:shadow-[0_6px_20px_rgba(232,160,32,0.40)] transition-all hover:scale-[1.02] text-sm md:text-base"
                        >
                            Förderung im Energie-Check prüfen
                            <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                        </Link>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
