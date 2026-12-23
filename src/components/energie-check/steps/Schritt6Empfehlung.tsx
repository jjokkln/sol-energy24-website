'use client';

import React, { useEffect } from 'react';
import { Sun, Battery, Plug, Zap, Thermometer, Snowflake, Check } from 'lucide-react';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { GEWERK_WIRKUNG, LABEL, SCHRITTE_GESAMT, SCHRITT_TITEL } from '@/lib/energie-check/constants';
import { anlagengroesse, jahresverbrauch, speichergroesse } from '@/lib/energie-check/berechnung';
import { interjektionen } from '@/lib/energie-check/crosssell';
import { Schritt, Weiter } from '../ui';
import { track, trackEinmal } from '@/lib/tracking';
import type { GewerkId } from '@/lib/energie-check/types';

const ICONS: Record<GewerkId, React.ComponentType<{ className?: string }>> = {
    pv: Sun,
    speicher: Battery,
    wallbox: Plug,
    notstrom: Zap,
    waermepumpe: Thermometer,
    klima: Snowflake,
};

const REIHENFOLGE: GewerkId[] = ['pv', 'speicher', 'wallbox', 'notstrom', 'waermepumpe', 'klima'];

export function Schritt6Empfehlung() {
    const store = useEnergieCheckStore();

    const verbrauch = jahresverbrauch(store);
    const kwp = anlagengroesse(store);
    const speicher = speichergroesse(store);
    const vorschlaege = interjektionen(store);
    const autarkie = speicher > 0 ? 70 : 30;

    // Jede eingeblendete Interjektion einmal zählen — sonst ist die
    // Annahmequote nicht auswertbar.
    useEffect(() => {
        vorschlaege.forEach((v) => trackEinmal('crosssell_shown', v.id, { gewerk: v.gewerk }));
    }, [vorschlaege]);

    return (
        <Schritt
            nummer={6}
            gesamt={SCHRITTE_GESAMT}
            titel={SCHRITT_TITEL[5]}
            frage={
                store.gewerke.pv
                    ? `Für dich passt: ${kwp.toLocaleString('de-DE')} kWp Photovoltaik${speicher ? ` mit ${speicher} kWh Speicher` : ''}.`
                    : 'Das schlagen wir dir vor.'
            }
        >
            {store.gewerke.pv && (
                <p className="-mt-1 mb-5 text-sm leading-relaxed text-steel">
                    Bei rund {verbrauch.toLocaleString('de-DE')} kWh Jahresverbrauch und deinen Zielen
                    deckt diese Konfiguration etwa <strong className="text-navy">{autarkie} %</strong> deines
                    Bedarfs aus eigener Erzeugung.
                </p>
            )}

            {/* Cross-Sell: ein fachlicher Hinweis, ein Ja-Button, kein Modal. */}
            {vorschlaege.length > 0 && (
                <div className="mb-6 space-y-3">
                    {vorschlaege.map((v) => (
                        <div
                            key={v.id}
                            className="rounded-[0.5rem] border-l-[3px] border-amber bg-amber/5 p-4"
                        >
                            <p className="text-sm leading-relaxed text-navy">{v.text}</p>
                            <div className="mt-3 flex flex-wrap items-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        store.vorschlagAnnehmen(v.id, v.gewerk);
                                        track('crosssell_accepted', { gewerk: v.gewerk, vorschlag: v.id });
                                    }}
                                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[0.5rem] bg-navy px-5 text-sm font-bold text-white transition-colors hover:bg-navy-deep"
                                >
                                    <Check className="h-4 w-4" /> {v.cta}
                                </button>
                                <span className="text-sm text-steel">Oder einfach weiter — kein Muss.</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <p className="mb-2 text-sm font-semibold text-navy">Das ist drin — du kannst alles abwählen:</p>
            <div className="space-y-2">
                {REIHENFOLGE.map((id) => {
                    const Icon = ICONS[id];
                    const aktiv = store.gewerke[id];
                    return (
                        <button
                            key={id}
                            type="button"
                            role="switch"
                            aria-checked={aktiv}
                            onClick={() => store.setzeGewerk(id, !aktiv)}
                            className={[
                                'flex min-h-[56px] w-full items-center gap-3 rounded-[0.5rem] border-2 px-4 py-3 text-left transition-all',
                                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2',
                                aktiv
                                    ? 'border-navy bg-pearl'
                                    : 'border-[rgba(15,40,80,0.12)] bg-white hover:border-amber/60',
                            ].join(' ')}
                        >
                            <span
                                className={[
                                    'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[0.4rem]',
                                    aktiv ? 'bg-navy text-white' : 'bg-pearl text-steel',
                                ].join(' ')}
                            >
                                <Icon className="h-4 w-4" />
                            </span>
                            <span className="flex-1">
                                <span className="block font-semibold leading-tight text-navy">{LABEL.gewerke[id]}</span>
                                <span className="mt-0.5 block text-xs text-steel">{GEWERK_WIRKUNG[id]}</span>
                            </span>
                            <span
                                className={[
                                    'relative h-6 w-11 flex-shrink-0 rounded-full transition-colors',
                                    aktiv ? 'bg-amber' : 'bg-[rgba(15,40,80,0.15)]',
                                ].join(' ')}
                                aria-hidden
                            >
                                <span
                                    className={[
                                        'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all',
                                        aktiv ? 'left-[22px]' : 'left-0.5',
                                    ].join(' ')}
                                />
                            </span>
                        </button>
                    );
                })}
            </div>

            <Weiter
                onClick={() => {
                    track('wizard_step', {
                        schritt: 6,
                        gewerke: REIHENFOLGE.filter((g) => store.gewerke[g]),
                    });
                    store.weiter();
                }}
                disabled={!REIHENFOLGE.some((g) => store.gewerke[g])}
            >
                Mein Ergebnis anzeigen
            </Weiter>

            {!REIHENFOLGE.some((g) => store.gewerke[g]) && (
                <p className="mt-3 text-sm text-steel">Wähl mindestens ein Gewerk aus, dann rechnen wir.</p>
            )}
        </Schritt>
    );
}
