import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Phone, Mail, Satellite, FileText, CalendarCheck, ArrowRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
    title: 'Danke — dein Energie-Check ist angekommen | Sol-Energy24',
    description: 'Was jetzt passiert: Dachprüfung, Festpreis-Angebot innerhalb von 24 Stunden, persönliches Gespräch mit Daniel Rempe.',
    robots: { index: false, follow: false },
};

const ABLAUF = [
    {
        icon: Satellite,
        zeit: 'Heute noch',
        titel: 'Wir sehen uns dein Dach an',
        text: 'Satellitenbild, Ausrichtung, Verschattung und Statik — bevor wir eine Zahl nennen.',
    },
    {
        icon: FileText,
        zeit: 'Innerhalb von 24 Stunden',
        titel: 'Dein Festpreis-Angebot per Mail',
        text: 'Mit Dachbelegungsplan, Ertragsprognose und Amortisationsrechnung. Verständlich, nicht als Zahlenwüste.',
    },
    {
        icon: CalendarCheck,
        zeit: 'Wenn du willst',
        titel: 'Ein Anruf, keine Verkaufsrunde',
        text: 'Offene Fragen klären wir am Telefon. Ein Termin bei dir zu Hause erst, wenn du ihn willst.',
    },
];

export default function DankePage() {
    return (
        <div className="flex min-h-screen flex-col font-sans">
            <Header />

            <main id="inhalt" className="flex-grow bg-pearl pb-20 pt-32 md:pt-40">
                <div className="container mx-auto max-w-4xl px-4">
                    <p className="eyebrow mb-3">Angekommen</p>
                    <h1 className="font-heading text-3xl font-bold text-navy md:text-5xl">
                        Danke — wir haben deinen Energie-Check.
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg text-steel">
                        Du bekommst keine Serienmail und keinen Anruf aus einem Callcenter.
                        {' '}{SITE.inhaber} sieht sich deinen Fall persönlich an.
                    </p>

                    <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {ABLAUF.map(({ icon: Icon, zeit, titel, text }) => (
                            <div key={titel} className="rounded-[0.5rem] border border-[rgba(15,40,80,0.08)] bg-white p-6">
                                <Icon className="h-7 w-7 text-amber" aria-hidden />
                                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-amber-ink">{zeit}</p>
                                <h2 className="font-heading mt-1 text-lg font-bold text-navy">{titel}</h2>
                                <p className="mt-2 text-sm leading-relaxed text-steel">{text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 flex flex-col gap-6 rounded-[0.5rem] border border-[rgba(15,40,80,0.08)] bg-white p-6 sm:flex-row sm:items-center">
                        <Image
                            src={SITE.portrait}
                            alt={`${SITE.inhaber}, Inhaber von ${SITE.firma}`}
                            width={112}
                            height={112}
                            className="h-28 w-28 flex-shrink-0 rounded-[0.5rem] object-cover object-top"
                        />
                        <div>
                            <p className="text-xs uppercase tracking-widest text-steel">Dein Ansprechpartner</p>
                            <p className="font-heading text-xl font-bold text-navy">{SITE.inhaber}</p>
                            <p className="mt-1 text-sm text-steel">
                                Inhaber von {SITE.firma}, {SITE.ort}. Wenn du nicht warten willst, ruf einfach an.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium">
                                <a href={SITE.telefonHref} className="inline-flex items-center gap-2 text-navy hover:text-amber-ink">
                                    <Phone className="h-4 w-4 text-amber" aria-hidden /> {SITE.telefon}
                                </a>
                                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-navy hover:text-amber-ink">
                                    <Mail className="h-4 w-4 text-amber" aria-hidden /> {SITE.email}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 rounded-[0.5rem] border-l-[3px] border-amber bg-white p-6">
                        <h2 className="font-heading text-lg font-bold text-navy">Du hast schon ein Angebot?</h2>
                        <p className="mt-2 text-sm leading-relaxed text-steel">
                            Schick es uns. Wir vergleichen ehrlich und sagen dir, welche Unterschiede
                            hinter dem Preis stecken — Modulklasse, Garantie, Montageart, Netzanmeldung.
                        </p>
                        <Link
                            href="/konfigurator"
                            className="mt-4 inline-flex items-center gap-2 font-semibold text-navy underline underline-offset-4 hover:text-amber-ink"
                        >
                            Angebot vergleichen lassen <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
