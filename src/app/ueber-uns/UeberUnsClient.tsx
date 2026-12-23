'use client';

import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { auftritt, einblenden } from '@/lib/motion/presets';
import { MapPin, Phone, Mail, Users, Award, Heart, ArrowRight } from 'lucide-react';
import { SITE } from '@/config/site';

const values = [
    {
        icon: <Heart className="w-6 h-6" />,
        title: "Persönlich",
        description: "Bei uns berät dich der Inhaber persönlich – nicht ein Call-Center."
    },
    {
        icon: <Award className="w-6 h-6" />,
        title: "Qualität",
        description: "Wir verbauen ausschließlich Premiumkomponenten namhafter Hersteller."
    },
    {
        icon: <Users className="w-6 h-6" />,
        title: "Eigenes Team",
        description: "Unsere geschulten Monteure – keine Subunternehmer."
    },
    {
        icon: <MapPin className="w-6 h-6" />,
        title: "Regional",
        description: "Aus Dormagen für NRW – wir sind schnell bei dir."
    }
];

const serviceRegions = [
    "Dormagen", "Neuss", "Düsseldorf", "Köln", "Krefeld",
    "Mönchengladbach", "Leverkusen", "Bergisch Gladbach"
];

export default function UeberUnsClient({ blogText }: { blogText?: string }) {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow">

                {/* Hero */}
                <section className="section-pearl pt-32 pb-12 md:pt-40 md:pb-20 overflow-hidden">
                    <div className="container mx-auto px-4 text-center">
                        <motion.p
                            {...auftritt()}
                            className="eyebrow mb-4"
                        >
                            Über uns
                        </motion.p>
                        <motion.h1
                            {...auftritt(1)}
                            className="font-heading text-3xl md:text-5xl font-bold text-navy mb-4"
                        >
                            Dein Solarteur aus <span className="text-amber-titel">Dormagen</span>
                        </motion.h1>
                        <motion.p
                            {...auftritt(2)}
                            className="text-base md:text-lg text-steel max-w-2xl mx-auto"
                        >
                            Sol-Energy24 steht für persönliche Beratung, höchste Qualität und regionale Nähe.
                            Hier steckt kein Konzern dahinter – sondern Leidenschaft für Solarenergie.
                        </motion.p>
                    </div>
                </section>

                {/* About Daniel */}
                <section className="section-white py-24">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
                            {/* Portrait */}
                            <div className="md:col-span-2">
                                <div className="aspect-[3/4] rounded-[0.5rem] overflow-hidden shadow-lg">
                                    <img
                                        src={SITE.portraitGross}
                                        alt="Daniel Rempe, Inhaber von Sol-Energy24, vor einem Haus mit Solarmodulen auf dem Dach"
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>
                            </div>

                            {/* Bio */}
                            <div className="md:col-span-3 space-y-6">
                                <p className="eyebrow">Dein Ansprechpartner</p>
                                <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy">
                                    Daniel Rempe
                                </h2>
                                <p className="text-amber-ink font-medium text-lg">Inhaber & Gründer von Sol-Energy24</p>
                                <div className="space-y-4 text-steel leading-relaxed">
                                    {blogText ? (
                                        blogText.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
                                            <p key={index}>{paragraph}</p>
                                        ))
                                    ) : (
                                        <>
                                            <p>
                                                Als Inhaber von Sol-Energy24 bin ich dein direkter Ansprechpartner – von der ersten
                                                Beratung bis zur fertigen Anlage auf deinem Dach. Ich berate dich persönlich und plane
                                                deine Solaranlage individuell auf deine Bedürfnisse zugeschnitten.
                                            </p>
                                            <p>
                                                Unser Standort in Dormagen ermöglicht uns, die gesamte Region Rheinland/NRW schnell
                                                und zuverlässig zu bedienen. Ob Neuss, Düsseldorf, Köln oder Krefeld – wir sind in
                                                kürzester Zeit bei dir vor Ort.
                                            </p>
                                            <p>
                                                Was uns auszeichnet: Wir arbeiten ausschließlich mit unserem eigenen, geschulten
                                                Montageteam. Keine Subunternehmer, keine Überraschungen. Qualität und Zuverlässigkeit
                                                stehen für uns an erster Stelle.
                                            </p>
                                        </>
                                    )}
                                </div>

                                {/* Contact info */}
                                <div className="flex flex-wrap gap-6 pt-2">
                                    <a href="tel:+4921338688820" className="flex items-center gap-2 text-steel hover:text-navy transition-colors">
                                        <Phone className="w-4 h-4" />
                                        <span className="text-sm font-medium">+49 (0) 2133 / 8688820</span>
                                    </a>
                                    <a href="mailto:info@sol-energy24.de" className="flex items-center gap-2 text-steel hover:text-navy transition-colors">
                                        <Mail className="w-4 h-4" />
                                        <span className="text-sm font-medium">info@sol-energy24.de</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="section-pearl py-20">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <p className="eyebrow mb-3">Was uns ausmacht</p>
                            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy">
                                Unsere Werte
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                            {values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    {...einblenden(index)}
                                    className="text-center card-pearl rounded-[0.5rem] p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="w-14 h-14 bg-navy text-white rounded-[0.5rem] mx-auto mb-4 flex items-center justify-center">
                                        {value.icon}
                                    </div>
                                    <h3 className="font-bold text-navy mb-2">{value.title}</h3>
                                    <p className="text-sm text-steel">{value.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Service Area */}
                <section className="section-white py-20">
                    <div className="container mx-auto px-4 text-center max-w-3xl">
                        <MapPin className="w-10 h-10 text-amber mx-auto mb-6" />
                        <p className="eyebrow mb-3">Unsere Region</p>
                        <h2 className="font-heading text-3xl font-bold text-navy mb-4">Unser Einzugsgebiet</h2>
                        <p className="text-steel mb-8">
                            Wir sind in der gesamten Region NRW / Rheinland für dich im Einsatz.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {serviceRegions.map((region) => (
                                <span
                                    key={region}
                                    className="px-4 py-2 bg-navy text-white rounded-[0.5rem] text-sm font-medium"
                                >
                                    {region}
                                </span>
                            ))}
                        </div>
                        <div className="mt-6 text-sm text-steel">
                            {SITE.strasse}, {SITE.plz} {SITE.ort} · IHK Mittlerer Niederrhein
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section-navy py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
                            Lerne uns kennen
                        </h2>
                        <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
                            Vereinbare jetzt dein kostenloses Beratungsgespräch mit Daniel Rempe.
                        </p>
                        <Link
                            href="/konfigurator"
                            className="inline-flex items-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] font-bold text-lg px-8 py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] hover:shadow-[0_6px_20px_rgba(232,160,32,0.40)] transition-all hover:scale-[1.02]"
                        >
                            Beratung vereinbaren
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
