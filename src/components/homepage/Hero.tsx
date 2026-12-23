"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { auftritt, szene } from '@/lib/motion/presets';
import { ArrowRight, CheckCircle2, Phone, Star } from 'lucide-react';
import { SITE, FREIGABEN, BESTPREIS_GARANTIE } from '@/config/site';
import { KiZeichen } from '@/components/shared/KiZeichen';

/**
 * Der Hero verkauft Solar konkret — dort kommt der Suchtraffic her. Das
 * Energiesystem steht eine Zeile darunter und übernimmt im Funnel.
 */
// „Bestpreis-Garantie" nur mit veröffentlichten Bedingungen, sonst entfällt der Punkt.
const TRUST = [
    'Ein Ansprechpartner für dein ganzes Energiesystem',
    `Eigenes Montageteam aus ${SITE.ort}`,
    ...(BESTPREIS_GARANTIE.freigegeben ? ['Bestpreis-Garantie'] : []),
    '0 % MwSt. auf private PV-Anlagen · Unverbindlich',
];

export function Hero() {
    const bewertungen = FREIGABEN.googleBewertungen;
    const seit = FREIGABEN.gruendungsjahr;

    return (
        <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden md:h-[90vh] md:min-h-[700px]">
            <div className="absolute inset-0 z-0 select-none">
                <img
                    src="/hero-solarhaus.jpg"
                    alt=""
                    aria-hidden
                    className="h-full w-full object-cover object-[68%_center]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a1e3d]/90 via-[#0F2850]/70 to-[#0F2850]/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e3d]/75 via-transparent to-transparent" />
                {/* Das Hintergrundbild ist mit KI erzeugt. */}
                <KiZeichen className="absolute right-4 top-24 md:right-8 md:top-28" />
            </div>

            <div className="container relative z-10 mx-auto px-5 pb-20 pt-32 md:pb-28 md:pt-40">
                <div className="flex flex-col items-start gap-12 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-3xl">
                        <motion.div
                            {...auftritt()}
                            className="mb-6 inline-flex items-center gap-2 rounded-[0.5rem] border border-white/20 bg-white/10 px-4 py-2 text-white"
                        >
                            <Star className="h-3.5 w-3.5 flex-shrink-0 fill-amber text-amber" aria-hidden />
                            <span className="text-xs font-medium tracking-wide md:text-sm">
                                Dein Fachbetrieb aus {SITE.ort}{seit ? ` · seit ${seit}` : ''} · 5,0 ★{' '}
                                {bewertungen ? `bei ${bewertungen} Google-Bewertungen` : 'Google'}
                            </span>
                        </motion.div>

                        <motion.h1
                            {...auftritt(1)}
                            className="font-heading mb-6 text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl"
                            style={{ fontVariationSettings: "'opsz' 72" }}
                        >
                            Was kostet deine <br />
                            <span className="font-light text-amber">Solaranlage</span> wirklich?
                        </motion.h1>

                        <motion.p
                            {...auftritt(2)}
                            className="mb-8 max-w-2xl font-sans text-base leading-relaxed text-white/85 md:text-xl"
                        >
                            In 2 Minuten zu deiner passenden Konfiguration und deinem Festpreis. Geplant und
                            montiert von deinem Fachbetrieb aus {SITE.ort} — Photovoltaik, Wärmepumpe und
                            Klimatechnik aus einer Hand.
                        </motion.p>

                        <motion.div
                            {...auftritt(3)}
                            className="mb-8 flex flex-col gap-4 sm:flex-row"
                        >
                            <Link
                                href="/konfigurator"
                                data-cta="hero_primaer"
                                className="btn-premium group inline-flex min-h-[56px] items-center justify-center rounded-[0.5rem] px-7 text-base !text-white md:text-lg"
                            >
                                <span>Energie-Check starten</span>
                                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="/leistungen"
                                className="inline-flex min-h-[56px] items-center justify-center rounded-[0.5rem] border border-white/30 px-7 font-medium text-white/85 transition-all hover:bg-white/10"
                            >
                                Wie es funktioniert
                            </Link>
                        </motion.div>

                        {/* Das Gesicht gehört in den Hero — bei einem lokalen
                            Fachbetrieb ist es das stärkste Einzelelement. */}
                        <motion.div
                            {...auftritt(4)}
                            className="mb-8 flex items-center gap-3"
                        >
                            <Image
                                src={SITE.portrait}
                                alt={`${SITE.inhaber}, Inhaber von ${SITE.firma}`}
                                width={56}
                                height={56}
                                className="h-14 w-14 rounded-full border-2 border-white/30 object-cover object-top"
                                priority
                            />
                            <div className="text-sm">
                                <p className="font-semibold text-white">{SITE.inhaber}, Inhaber</p>
                                <a
                                    href={SITE.telefonHref}
                                    data-cta="hero_telefon"
                                    className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-amber"
                                >
                                    <Phone className="h-3.5 w-3.5" aria-hidden />
                                    {FREIGABEN.durchwahl ?? SITE.telefon}
                                </a>
                            </div>
                        </motion.div>

                        <motion.ul
                            {...szene(5)}
                            className="grid grid-cols-1 gap-2 border-t border-white/10 pt-6 sm:grid-cols-2"
                        >
                            {TRUST.map((t) => (
                                <li key={t} className="flex items-start gap-2 text-sm text-white/85">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber" aria-hidden />
                                    {t}
                                </li>
                            ))}
                        </motion.ul>
                    </div>
                </div>
            </div>

            {/* Siegel und Prüfangaben getrennt: Im Original steht die Schrift
                schwarz neben dem Siegel und ist auf dem dunklen Bild nicht zu
                lesen. */}
            <motion.div
                {...auftritt(4)}
                className="pointer-events-none absolute bottom-8 right-8 z-20 hidden items-center gap-4 lg:flex xl:bottom-12 xl:right-12"
            >
                <img src="/new/tuev-siegel.png" alt="TÜV Rheinland Certified" width={300} height={298} className="h-auto w-28 object-contain drop-shadow-2xl xl:w-36" />
                <div className="text-sm leading-relaxed text-white drop-shadow-lg xl:text-base">
                    <p>IEC 61215</p>
                    <p>IEC 61730</p>
                    <p>Regular Production Surveillance</p>
                    <p className="mt-3">www.tuv.com</p>
                    <p>ID 1111279451</p>
                </div>
            </motion.div>
        </section>
    );
}
