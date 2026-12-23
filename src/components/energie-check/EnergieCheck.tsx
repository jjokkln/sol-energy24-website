'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, Check, Phone, RotateCcw } from 'lucide-react';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { SCHRITTE_GESAMT, SCHRITT_TITEL, fortschritt } from '@/lib/energie-check/constants';
import { SITE } from '@/config/site';
import { track } from '@/lib/tracking';
import type { Einstieg } from '@/lib/energie-check/types';

import { Schritt1Einstieg } from './steps/Schritt1Einstieg';
import { Schritt2Zuhause } from './steps/Schritt2Zuhause';
import { Schritt3Ort } from './steps/Schritt3Ort';
import { Schritt4Bestand } from './steps/Schritt4Bestand';
import { Schritt5Ziel } from './steps/Schritt5Ziel';
import { Schritt6Empfehlung } from './steps/Schritt6Empfehlung';
import { Schritt7Ergebnis } from './steps/Schritt7Ergebnis';
import { Schritt8Kontakt } from './steps/Schritt8Kontakt';
import { AusstiegGewerbe, AusstiegMieter } from './Ausstiege';
import { BestpreisPfad } from './BestpreisPfad';

const VORTEILE = [
    'Ergebnis vor dem Formular — ohne Kontaktdaten',
    'Ein Ansprechpartner für dein ganzes Energiesystem',
    'Festpreis-Angebot innerhalb von 24 Stunden',
];

export function EnergieCheck({
    startEinstieg,
    uebernahme,
}: {
    startEinstieg?: Einstieg;
    /** Werte aus Sparrechner oder Paketklick, per Query-Parameter übergeben. */
    uebernahme?: { verbrauchKwh?: number; strompreis?: number; paket?: string; startSchritt?: number };
}) {
    const store = useEnergieCheckStore();
    const [bestpreis, setBestpreis] = useState(false);

    /**
     * „Weiter, wo du aufgehört hast?" darf nur erscheinen, wenn der Fortschritt
     * aus einer früheren Sitzung stammt — beim normalen Vorwärtsgehen wäre das
     * Band eine Einladung, den eigenen Fortschritt wegzuwerfen.
     */
    const [wiedereinstieg, setWiedereinstieg] = useState(false);
    const [einstiegGeprueft, setEinstiegGeprueft] = useState(false);
    useEffect(() => {
        if (einstiegGeprueft || !store.hydriert) return;
        // Einmalig nach dem Laden aus localStorage, kein Kreislauf (Regel ab eslint-config-next 16.4).
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWiedereinstieg(store.currentStep > 1);
        setEinstiegGeprueft(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [store.hydriert, einstiegGeprueft]);

    // Einstieg aus `?start=` übernehmen.
    useEffect(() => {
        if (startEinstieg && startEinstieg !== store.einstieg && !store.hatFortschritt) {
            store.setzeEinstieg(startEinstieg);
        }
        // Nur beim ersten Rendern — später entscheidet der Besucher.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [startEinstieg]);

    // Werte aus dem Sparrechner übernehmen und die beantworteten Schritte
    // überspringen. Der Besucher soll nicht zweimal dasselbe eingeben.
    const [uebernommen, setUebernommen] = useState(false);
    useEffect(() => {
        if (!uebernahme || uebernommen) return;
        if (uebernahme.verbrauchKwh || uebernahme.strompreis || uebernahme.paket) {
            store.uebernehmeRechner(uebernahme);
            if (uebernahme.startSchritt && store.currentStep < uebernahme.startSchritt) {
                store.setStep(uebernahme.startSchritt);
            }
            track('calculator_handoff', {
                verbrauch: uebernahme.verbrauchKwh ?? null,
                paket: uebernahme.paket ?? null,
            });
        }
        // Einmalig, die Sperre verhindert jede Wiederholung (Regel ab eslint-config-next 16.4).
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUebernommen(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [uebernahme, uebernommen]);

    // Abbruch messen: Wer die Seite ohne Absenden verlässt, ist die
    // wichtigste Information für die nächste Iteration.
    useEffect(() => {
        function beiAbschied() {
            if (store.currentStep > 1 && store.currentStep <= SCHRITTE_GESAMT) {
                track('wizard_abandon', { letzter_schritt: store.currentStep, einstieg: store.einstieg });
            }
        }
        window.addEventListener('pagehide', beiAbschied);
        return () => window.removeEventListener('pagehide', beiAbschied);
    }, [store.currentStep, store.einstieg]);

    const schritt = store.currentStep;
    const prozent = uebernahme?.startSchritt && schritt <= uebernahme.startSchritt
        ? Math.max(50, fortschritt(schritt))
        : fortschritt(schritt);

    // Ausstiege haben Vorrang vor dem regulären Schritt.
    const ausstieg =
        store.wohnstatus === 'miete'
            ? 'mieter'
            : store.gebaeudetyp === 'gewerbe' && schritt >= 2
              ? 'gewerbe'
              : null;

    function inhalt() {
        if (bestpreis) return <BestpreisPfad onZurueck={() => setBestpreis(false)} />;
        if (ausstieg === 'mieter')
            return <AusstiegMieter onTrotzdem={() => store.setzeWert('wohnstatus', '')} />;
        if (ausstieg === 'gewerbe')
            return <AusstiegGewerbe onTrotzdem={() => store.setzeWert('gebaeudetyp', '')} />;

        switch (schritt) {
            case 1: return <Schritt1Einstieg onBestpreis={() => setBestpreis(true)} />;
            case 2: return <Schritt2Zuhause />;
            case 3: return <Schritt3Ort />;
            case 4: return <Schritt4Bestand />;
            case 5: return <Schritt5Ziel />;
            case 6: return <Schritt6Empfehlung />;
            case 7: return <Schritt7Ergebnis />;
            case 8: return <Schritt8Kontakt />;
            default: return <Schritt1Einstieg onBestpreis={() => setBestpreis(true)} />;
        }
    }

    const zeigeFortsetzen = wiedereinstieg && schritt > 1 && !bestpreis;

    // Der Energie-Check passt immer auf den Bildschirm:
    // Die Karte ist höchstens so hoch wie das Fenster abzüglich Rand, längere
    // Schritte scrollen in der Hauptspalte, nicht auf der Seite. Die Ränder
    // entsprechen dem `py` der Seite (`app/konfigurator/page.tsx`).
    return (
        <div className="flex max-h-[calc(100dvh-8rem)] w-full flex-col overflow-hidden sm:max-h-[calc(100dvh-10rem)] md:flex-row">
            {/* Seitenspalte: Nutzenversprechen, Fortschritt, Ansprechpartner */}
            <aside className="hidden flex-col justify-between overflow-y-auto border-r border-[rgba(15,40,80,0.08)] bg-pearl p-8 md:flex md:w-1/3 md:p-10">
                <div>
                    <h2 className="font-heading text-2xl font-bold leading-tight text-navy">
                        Was kostet deine Energielösung?
                    </h2>
                    <p className="mt-3 text-steel">Finde es in 2 Minuten heraus.</p>

                    <ul className="mt-6 space-y-3">
                        {VORTEILE.map((v) => (
                            <li key={v} className="flex items-start gap-2.5 text-sm font-medium text-navy">
                                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber" aria-hidden />
                                {v}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-8">
                    <div className="mb-6 flex items-center gap-3 rounded-[0.5rem] border border-[rgba(15,40,80,0.08)] bg-white p-3">
                        <Image
                            src={SITE.portrait}
                            alt={`${SITE.inhaber}, Inhaber von ${SITE.firma}`}
                            width={56}
                            height={56}
                            className="h-14 w-14 rounded-full object-cover object-top"
                        />
                        <div className="min-w-0">
                            <p className="text-xs text-steel">Dein Ansprechpartner</p>
                            <p className="font-bold leading-tight text-navy">{SITE.inhaber}</p>
                            <a
                                href={SITE.telefonHref}
                                className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-steel hover:text-navy"
                            >
                                <Phone className="h-3 w-3" aria-hidden /> {SITE.telefon}
                            </a>
                        </div>
                    </div>

                    <Fortschritt schritt={schritt} prozent={prozent} />
                </div>
            </aside>

            {/* Hauptspalte */}
            <div className="flex min-h-0 w-full flex-col overflow-y-auto p-4 sm:p-6 md:w-2/3 md:p-10">
                <div className="md:hidden">
                    <Fortschritt schritt={schritt} prozent={prozent} kompakt />
                </div>

                {zeigeFortsetzen && (
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[0.5rem] border border-[rgba(15,40,80,0.12)] bg-pearl px-4 py-2.5 text-sm">
                        <span className="text-steel">Weiter, wo du aufgehört hast?</span>
                        <button
                            type="button"
                            onClick={store.neuStarten}
                            className="inline-flex items-center gap-1.5 text-steel underline underline-offset-4 hover:text-navy"
                        >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Von vorn beginnen
                        </button>
                    </div>
                )}

                <div className="flex-1">{inhalt()}</div>

                {schritt > 1 && !bestpreis && (
                    <div className="mt-6 pt-4">
                        <button
                            type="button"
                            onClick={store.zurueck}
                            className="inline-flex items-center gap-2 text-sm font-medium text-steel transition-colors hover:text-navy"
                        >
                            <ArrowLeft className="h-4 w-4" aria-hidden /> Zurück
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

function Fortschritt({ schritt, prozent, kompakt }: { schritt: number; prozent: number; kompakt?: boolean }) {
    const titel = SCHRITT_TITEL[Math.min(schritt, SCHRITTE_GESAMT) - 1];
    return (
        <div className={kompakt ? 'mb-5' : ''}>
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-navy">
                    Schritt {schritt} von {SCHRITTE_GESAMT}: {titel}
                </span>
                <span className="text-xs text-steel">{prozent} %</span>
            </div>
            <div
                className="h-2 w-full overflow-hidden rounded-full bg-[rgba(15,40,80,0.1)]"
                role="progressbar"
                aria-valuenow={prozent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Fortschritt im Energie-Check"
            >
                <div className="h-full rounded-full bg-amber transition-all duration-(--dauer-mittel)" style={{ width: `${prozent}%` }} />
            </div>
        </div>
    );
}
