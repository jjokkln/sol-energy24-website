import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { EnergieCheck } from '@/components/energie-check/EnergieCheck';
import { istEinstieg } from '@/lib/energie-check/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Energie-Check | Sol-Energy24',
    description:
        'In 2 Minuten zu deiner passenden Konfiguration aus Photovoltaik, Speicher, Wärmepumpe und Klimatechnik — inklusive Preisrahmen, bevor du Kontaktdaten hinterlässt.',
};

function zahl(wert: string | string[] | undefined): number | undefined {
    if (typeof wert !== 'string') return undefined;
    const n = Number(wert.replace(',', '.'));
    return Number.isFinite(n) && n > 0 ? n : undefined;
}

export default async function KonfiguratorPage({
    searchParams,
}: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
    const params = await searchParams;
    const start = typeof params.start === 'string' ? params.start : undefined;
    const einstieg = istEinstieg(start) ? start : undefined;

    const verbrauchKwh = zahl(params.verbrauch);
    const strompreis = zahl(params.strompreis);
    const paket = typeof params.paket === 'string' ? params.paket : undefined;
    const hatUebernahme = !!(verbrauchKwh || strompreis || paket);

    return (
        <main id="inhalt" className="relative flex h-[100dvh] flex-col justify-center overflow-hidden py-16 sm:py-20">
            <Link
                href="/"
                aria-label="Zurück zur Startseite"
                className="absolute left-4 top-4 z-50 flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 font-medium text-white shadow-lg backdrop-blur-md transition-all hover:bg-white/30 sm:left-8 sm:top-8"
            >
                <ArrowLeft className="h-5 w-5" />
                <span className="hidden sm:inline">Zurück zur Startseite</span>
            </Link>

            <div className="fixed inset-0 -z-10 h-[100dvh] w-full bg-[url('/background-sonne.svg')] bg-cover bg-center bg-no-repeat pointer-events-none" />

            <div className="container mx-auto px-4">
                {/* Genau eine h1 pro Seite. Sichtbar ist die Frage in der
                    Seitenspalte des Energie-Checks; für Screenreader und
                    Suchmaschinen steht die Überschrift hier. */}
                <h1 className="sr-only">
                    Energie-Check: Photovoltaik, Wärmepumpe und Klimatechnik berechnen
                </h1>

                <div className="mx-auto max-w-6xl overflow-hidden rounded-[0.5rem] bg-white shadow-2xl">
                    <EnergieCheck
                        startEinstieg={einstieg}
                        uebernahme={
                            hatUebernahme
                                ? { verbrauchKwh, strompreis, paket, startSchritt: 2 }
                                : undefined
                        }
                    />
                </div>
            </div>
        </main>
    );
}
