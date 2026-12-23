'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { einblenden } from '@/lib/motion/presets';
import { ArrowRight, Check, X } from 'lucide-react';
import { GEWERKE_MODUS, SITE } from '@/config/site';

/**
 * Warum ein Ansprechpartner relevant ist — gezeigt am Gegenteil, nicht
 * behauptet.
 *
 * Die Kernaussage hängt an `GEWERKE_MODUS`: Erst wenn bestätigt ist, dass
 * Wärmepumpe und Klimatechnik mit eigenem Personal ausgeführt werden, darf
 * hier „keine drei Firmen" stehen. Vorher gilt die abgeschwächte Fassung,
 * die in jedem Fall haltbar ist.
 */
const AUSSAGE = {
    eigen: {
        titel: 'Wir planen dein Energiesystem in einem Stück.',
        text: `Photovoltaik, Speicher, Wallbox, Wärmepumpe und Klima legen wir gemeinsam aus und führen sie mit unserem eigenen Team aus — ein Angebot, ein Termin, ein Verantwortlicher. Keine drei Firmen, die sich gegenseitig den Schwarzen Peter zuschieben.`,
    },
    partner: {
        titel: 'Ein Vertrag, ein Ansprechpartner, eine Verantwortung.',
        text: `Photovoltaik, Speicher, Wallbox, Wärmepumpe und Klima werden gemeinsam ausgelegt. Wo wir mit festen Partnerbetrieben arbeiten, koordinieren wir sie — dein Vertragspartner bleibt ${SITE.firma}, und im Störungsfall rufst du eine Nummer an, nicht drei.`,
    },
    unbestaetigt: {
        titel: 'Ein Vertrag, ein Ansprechpartner, eine Verantwortung.',
        text: `Photovoltaik, Speicher, Wallbox, Wärmepumpe und Klima werden gemeinsam ausgelegt statt nacheinander zusammengestückelt — ein Angebot, ein Termin, ein Verantwortlicher. Im Störungsfall rufst du eine Nummer an, nicht drei.`,
    },
}[GEWERKE_MODUS];

const VERGLEICH = [
    {
        thema: 'Angebotsphase',
        einzeln: 'Drei Termine, drei Angebote, drei Rechenwege — vergleichbar ist am Ende nichts.',
        einer: 'Ein Termin, ein Angebot, eine Auslegung über alle Gewerke.',
    },
    {
        thema: 'Termine',
        einzeln: 'Jeder Betrieb kommt, wann er kann. Wer zuerst fertig ist, blockiert den Nächsten.',
        einer: 'Wir takten die Gewerke selbst — du hörst einen Terminplan, nicht drei.',
    },
    {
        thema: 'Auslegung',
        einzeln: 'Die Anlage kennt die Wärmepumpe nicht, die Wärmepumpe kennt den Speicher nicht.',
        einer: 'Stromverbrauch, Erzeugung und Speicher werden zusammen gerechnet.',
    },
    {
        thema: 'Wenn etwas nicht läuft',
        einzeln: 'Jeder verweist auf den anderen. Du wirst zum Projektleiter deines eigenen Hauses.',
        einer: 'Du rufst unser Team an. Die Zuständigkeit ist geklärt, bevor die Frage kommt.',
    },
];

export function DreiGewerke() {
    return (
        <section className="section-white py-20 md:py-28">
            <div className="container mx-auto px-4">
                <motion.div
                    {...einblenden()}
                    className="mx-auto max-w-3xl"
                >
                    <p className="eyebrow mb-4">Photovoltaik · Wärmepumpe · Klimatechnik</p>
                    <h2 className="font-heading text-3xl font-bold text-navy md:text-5xl">
                        Warum Einzelgewerke teuer werden
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-steel">
                        Der Solarteur legt die Anlage aus, ohne die Wärmepumpe zu kennen. Der
                        Heizungsbauer dimensioniert die Wärmepumpe, ohne den Speicher zu kennen. Am Ende
                        passt der Stromverbrauch nicht zur Erzeugung — und wenn etwas nicht
                        funktioniert, verweist jeder auf den anderen.
                    </p>

                    <h3 className="font-heading mt-8 text-xl font-bold text-navy md:text-2xl">
                        {AUSSAGE.titel}
                    </h3>
                    <p className="mt-3 leading-relaxed text-steel">{AUSSAGE.text}</p>
                </motion.div>

                <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-[0.5rem] border border-[rgba(15,40,80,0.08)]">
                    <div className="grid grid-cols-1 divide-y divide-[rgba(15,40,80,0.08)] md:grid-cols-2 md:divide-x md:divide-y-0">
                        <div className="bg-pearl px-6 py-4">
                            <p className="font-heading font-bold text-navy">Drei Betriebe</p>
                        </div>
                        <div className="bg-navy px-6 py-4">
                            <p className="font-heading font-bold text-white">
                                Ein Betrieb: {SITE.firma}
                            </p>
                        </div>
                    </div>

                    {VERGLEICH.map((z) => (
                        <div
                            key={z.thema}
                            className="grid grid-cols-1 border-t border-[rgba(15,40,80,0.08)] md:grid-cols-2"
                        >
                            <div className="flex gap-3 px-6 py-5">
                                <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-600" aria-hidden />
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-steel">{z.thema}</p>
                                    <p className="mt-1 text-sm leading-relaxed text-steel">{z.einzeln}</p>
                                </div>
                            </div>
                            <div className="flex gap-3 border-t border-[rgba(15,40,80,0.08)] bg-pearl/60 px-6 py-5 md:border-l md:border-t-0">
                                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" aria-hidden />
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-steel">{z.thema}</p>
                                    <p className="mt-1 text-sm leading-relaxed text-navy">{z.einer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link
                        href="/konfigurator"
                        data-cta="drei_gewerke"
                        className="btn-premium inline-flex min-h-[56px] items-center gap-2 rounded-[0.5rem] px-8 text-base font-bold"
                    >
                        Energie-Check starten <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
