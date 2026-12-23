import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Phone } from 'lucide-react';
import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { GEWERKE_MODUS, SITE } from '@/config/site';
import { KiZeichen } from '@/components/shared/KiZeichen';

/**
 * Gemeinsames Gerüst für die Gewerke-Seiten (Wärmepumpe, Klimatechnik).
 * Beide brauchen dasselbe: Einstieg in den Energie-Check mit dem passenden
 * `?start=`-Parameter, eine ehrliche Leistungsbeschreibung und den Bezug zur
 * Photovoltaik — dort liegt der eigentliche Grund, beides zusammen zu planen.
 * Auch Gerüst der Ortsseiten (/photovoltaik/[ort]): ohne
 * `startParameter` startet der Energie-Check mit Photovoltaik.
 */
export interface GewerkSeiteProps {
    eyebrow: string;
    titel: string;
    einleitung: string;
    startParameter?: 'waermepumpe' | 'klima';
    ctaText: string;
    punkte: { titel: string; text: string }[];
    zusammenspiel: { titel: string; text: string };
    /** `ki`: vollständig KI-erzeugt → EU-Zeichen auf dem Bild. */
    bild: { src: string; alt: string; ki?: boolean };
    hinweis?: React.ReactNode;
    /** Zusätzlicher Block unter dem Hinweis, z. B. Stadtteile und Nachbarorte. */
    extra?: React.ReactNode;
}

const SYSTEMSATZ = {
    eigen: `Planung, Montage und Inbetriebnahme laufen bei uns über ein Team — ein Angebot, ein Termin, ein Verantwortlicher.`,
    partner: `Wo wir mit festen Partnerbetrieben arbeiten, koordinieren wir sie selbst. Dein Vertragspartner bleibt ${SITE.firma}.`,
    unbestaetigt: `Du hast einen Vertragspartner, einen Ansprechpartner und eine Verantwortung — statt drei Betriebe, die sich gegenseitig zuweisen.`,
}[GEWERKE_MODUS];

export function GewerkSeite(props: GewerkSeiteProps) {
    const checkHref = props.startParameter ? `/konfigurator?start=${props.startParameter}` : '/konfigurator';
    return (
        <div className="flex min-h-screen flex-col font-sans">
            <Header />

            <main id="inhalt" className="flex-grow">
                <section className="section-pearl pb-16 pt-32 md:pb-20 md:pt-40">
                    <div className="container mx-auto grid grid-cols-1 max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
                        <div>
                            <p className="eyebrow mb-3">{props.eyebrow}</p>
                            <h1 className="font-heading text-3xl font-bold leading-tight text-navy md:text-5xl">
                                {props.titel}
                            </h1>
                            <p className="mt-5 text-lg leading-relaxed text-steel">{props.einleitung}</p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href={checkHref}
                                    className="btn-premium inline-flex min-h-[56px] items-center justify-center gap-2 rounded-[0.5rem] px-7 font-bold"
                                >
                                    {props.ctaText} <ArrowRight className="h-5 w-5" />
                                </Link>
                                <a
                                    href={SITE.telefonHref}
                                    className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-[0.5rem] border-2 border-navy/15 px-7 font-medium text-navy transition-colors hover:bg-white"
                                >
                                    <Phone className="h-4 w-4 text-amber" aria-hidden /> {SITE.telefon}
                                </a>
                            </div>
                        </div>

                        <div className="relative overflow-hidden rounded-[0.5rem] shadow-lg">
                            <Image
                                src={props.bild.src}
                                alt={props.bild.alt}
                                width={800}
                                height={600}
                                className="h-full w-full object-cover"
                            />
                            {props.bild.ki && <KiZeichen className="absolute bottom-3 right-3" />}
                        </div>
                    </div>
                </section>

                <section className="section-white py-16 md:py-24">
                    <div className="container mx-auto max-w-5xl px-4">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            {props.punkte.map((p) => (
                                <div key={p.titel} className="card-base rounded-[0.5rem] p-6">
                                    <h2 className="font-heading flex items-start gap-2 text-lg font-bold text-navy">
                                        <Check className="mt-1 h-4 w-4 flex-shrink-0 text-amber" aria-hidden />
                                        {p.titel}
                                    </h2>
                                    <p className="mt-2 text-sm leading-relaxed text-steel">{p.text}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 rounded-[0.5rem] border-l-[3px] border-amber bg-pearl p-6">
                            <h2 className="font-heading text-xl font-bold text-navy">{props.zusammenspiel.titel}</h2>
                            <p className="mt-2 leading-relaxed text-steel">{props.zusammenspiel.text}</p>
                            <p className="mt-3 leading-relaxed text-navy">{SYSTEMSATZ}</p>
                        </div>

                        {props.hinweis && (
                            <div className="mt-6 text-sm leading-relaxed text-steel">{props.hinweis}</div>
                        )}

                        {props.extra}
                    </div>
                </section>

                <section className="section-navy py-16 md:py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="font-heading mb-4 text-2xl font-bold text-white md:text-4xl">
                            Was kostet das bei dir?
                        </h2>
                        <p className="mx-auto mb-8 max-w-xl text-lg text-white/75">
                            Der Energie-Check dauert 2 Minuten. Du siehst dein Ergebnis, bevor du
                            Kontaktdaten hinterlässt.
                        </p>
                        <Link
                            href={checkHref}
                            className="btn-premium inline-flex min-h-[56px] items-center gap-2 rounded-[0.5rem] px-8 text-lg font-bold"
                        >
                            {props.ctaText} <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
