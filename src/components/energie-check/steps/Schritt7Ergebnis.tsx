'use client';

import React, { useEffect } from 'react';
import { ArrowRight, BadgeEuro, PiggyBank, Sun, Info } from 'lucide-react';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { LABEL, SCHRITTE_GESAMT, SCHRITT_TITEL } from '@/lib/energie-check/constants';
import { aufHundert, berechneErgebnis, euro } from '@/lib/energie-check/berechnung';
import { FOERDERUNG, schaetzeFoerderung } from '@/lib/energie-check/foerderung';
import { FREIGABEN } from '@/config/site';
import { Schritt, Weiter } from '../ui';
import { trackEinmal } from '@/lib/tracking';
import type { GewerkId } from '@/lib/energie-check/types';

/**
 * Das Ergebnis kommt VOR dem Formular. Der Besucher gibt keine Kontaktdaten
 * her, um eine Zahl zu sehen — er sieht die Zahl und fordert danach das
 * verbindliche Angebot an.
 */
export function Schritt7Ergebnis() {
    const store = useEnergieCheckStore();
    const e = berechneErgebnis(store, FREIGABEN.finanzierung);

    const gewaehlt = (Object.keys(store.gewerke) as GewerkId[]).filter((g) => store.gewerke[g]);
    const mitPreis = store.gewerke.pv || store.gewerke.speicher;
    const ohnePreis = gewaehlt.filter((g) => g === 'waermepumpe' || g === 'klima' || g === 'wallbox' || g === 'notstrom');

    const foerderung = store.gewerke.waermepumpe
        ? schaetzeFoerderung({ heizungAlt: store.heizung || 'unbekannt', kostenWaermepumpe: 25000 })
        : null;

    useEffect(() => {
        trackEinmal('result_shown', 'schritt7', {
            gewerke: gewaehlt,
            kwp: e.kwp,
            preis_von: Math.round(e.preisVon),
        });
    }, [gewaehlt, e.kwp, e.preisVon]);

    return (
        <Schritt
            nummer={7}
            gesamt={SCHRITTE_GESAMT}
            titel={SCHRITT_TITEL[6]}
            frage="Das kommt für dich heraus."
        >
            {mitPreis && (
                <div className="rounded-[0.5rem] bg-navy p-5 text-white sm:p-6">
                    <p className="flex items-center gap-2 text-sm text-white/70">
                        <Sun className="h-4 w-4 text-amber" aria-hidden />
                        {e.kwp.toLocaleString('de-DE')} kWp Photovoltaik
                        {e.speicherKwh > 0 && ` · ${e.speicherKwh} kWh Speicher`}
                    </p>
                    <p className="font-heading mt-2 text-2xl font-bold sm:text-3xl">
                        ca. {euro(aufHundert(e.preisVon))} – {euro(aufHundert(e.preisBis))}
                    </p>
                    <p className="mt-1 text-sm text-white/70">inkl. Montage · 0 % MwSt. auf private PV-Anlagen</p>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-[0.4rem] border border-white/10 bg-white/10 p-3">
                            <p className="flex items-center gap-1.5 text-xs text-white/80">
                                <PiggyBank className="h-3.5 w-3.5 text-amber" aria-hidden /> Ersparnis im Jahr
                            </p>
                            <p className="mt-1 text-xl font-bold">{euro(aufHundert(e.ersparnisJahr))}</p>
                        </div>
                        <div className="rounded-[0.4rem] border border-white/10 bg-white/10 p-3">
                            <p className="flex items-center gap-1.5 text-xs text-white/80">
                                <BadgeEuro className="h-3.5 w-3.5 text-amber" aria-hidden />
                                {store.gewerke.waermepumpe ? 'Strom pro Monat (inkl. Wärmepumpe)' : 'Strom pro Monat'}
                            </p>
                            <p className="mt-1 text-xl font-bold">
                                {euro(e.stromkostenHeuteMonat)} <span className="text-white/60">→</span>{' '}
                                <span className="text-amber">ca. {euro(e.reststromMonat)}</span>
                            </p>
                        </div>
                    </div>

                    {store.gewerke.waermepumpe && (
                        <p className="mt-3 text-xs leading-relaxed text-white/70">
                            Der linke Wert enthält den zusätzlichen Strombedarf der Wärmepumpe — deine
                            Heizkosten für Gas oder Öl entfallen dafür.
                        </p>
                    )}

                    {e.rateMonat !== null && FREIGABEN.finanzierung && (
                        <p className="mt-4 rounded-[0.4rem] bg-white/10 p-3 text-sm">
                            Finanzierungsrate ca. <strong>{euro(e.rateMonat)} im Monat</strong> gegenüber deiner
                            heutigen Stromrechnung von {euro(e.stromkostenHeuteMonat)}.{' '}
                            <span className="text-white/70">{FREIGABEN.finanzierung.hinweis}</span>
                        </p>
                    )}
                </div>
            )}

            {ohnePreis.length > 0 && (
                <div className="mt-4 rounded-[0.5rem] border-2 border-[rgba(15,40,80,0.12)] bg-white p-4">
                    <p className="text-sm font-semibold text-navy">
                        Zusätzlich im Angebot: {ohnePreis.map((g) => LABEL.gewerke[g]).join(' · ')}
                    </p>
                    <p className="mt-1 text-sm text-steel">
                        Dafür nennen wir dir keinen Schätzpreis. Was eine Wärmepumpe oder eine
                        Klimaanlage kostet, hängt an Hydraulik, Leitungswegen und Raumaufteilung — das
                        sehen wir uns an, statt eine Zahl zu raten, die später nicht hält.
                    </p>
                </div>
            )}

            {/* Förderung — der stärkste Einzelhebel im Wärmepumpen-Pfad. */}
            {store.gewerke.waermepumpe && (
                <div className="mt-4 rounded-[0.5rem] border-2 border-amber/40 bg-amber/10 p-4">
                    <p className="font-heading text-base font-bold text-navy">
                        Förderung für deine Wärmepumpe
                    </p>
                    {foerderung ? (
                        <p className="mt-1 text-sm leading-relaxed text-navy">
                            Für deine Konstellation ({foerderung.bausteine.join(' + ')}) sind{' '}
                            <strong>{foerderung.satz} %</strong> realistisch — das wären rund{' '}
                            <strong>{euro(aufHundert(foerderung.betrag))}</strong> Zuschuss.{' '}
                            <span className="text-steel">
                                Stand {FOERDERUNG.stand}, unverbindlich und keine Zusage; maßgeblich ist der
                                Bescheid der Förderstelle.
                            </span>
                        </p>
                    ) : (
                        <p className="mt-1 text-sm leading-relaxed text-navy">
                            Der Austausch einer alten Heizung wird über die BEG bezuschusst. Wie hoch der
                            Zuschuss in deinem Fall ausfällt, hängt an deiner alten Heizung und deinem
                            Haushalt — das rechnen wir dir im Angebot konkret aus.
                        </p>
                    )}
                    <p className="mt-2 text-sm font-semibold text-navy">
                        Den Förderantrag stellst du selbst.
                    </p>
                </div>
            )}

            <div className="mt-6 rounded-[0.5rem] border-2 border-navy/15 bg-pearl p-5">
                <h3 className="font-heading text-lg font-bold text-navy">Willst du den exakten Festpreis?</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                    Wir prüfen dein Dach per Satellitenbild und sehen uns die Statik an. Du bekommst
                    dein persönliches Festpreis-Angebot mit Dachbelegungsplan, Ertragsprognose und
                    Amortisationsrechnung — <strong className="text-navy">innerhalb von 24 Stunden per Mail</strong>.
                </p>
                <Weiter onClick={() => store.weiter()}>
                    Festpreis-Angebot anfordern <ArrowRight className="ml-2 inline h-4 w-4" />
                </Weiter>
            </div>

            <p className="mt-4 flex gap-2 text-xs leading-relaxed text-steel">
                <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                Alle Angaben sind unverbindliche Richtwerte auf Basis deiner Eingaben. Tatsächlicher
                Ertrag und Preis hängen von Dachausrichtung, Verschattung, Statik und Netzanschluss ab.
            </p>
        </Schritt>
    );
}
