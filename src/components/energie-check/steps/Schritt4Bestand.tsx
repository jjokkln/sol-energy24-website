'use client';

import React from 'react';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { LABEL, SCHRITTE_GESAMT, SCHRITT_TITEL } from '@/lib/energie-check/constants';
import { Schritt, Weiter } from '../ui';
import { track } from '@/lib/tracking';

/**
 * Bestandsaufnahme statt Produktauswahl. Für den Besucher fühlt sich das nach
 * Beratung an — für uns ist es die vollständige Bedarfsdiagnose und die
 * Grundlage jeder Empfehlung in Schritt 6.
 */
export function Schritt4Bestand() {
    const store = useEnergieCheckStore();

    // Beim Wärmepumpen-Einstieg wurde die Heizung schon in Schritt 1 gefragt,
    // dafür fehlt dort die Stromrechnung. Genau diese Lücke wird hier gefüllt.
    const heizungFehlt = store.einstieg !== 'waermepumpe';
    const stromkostenFehlt = store.einstieg !== 'pv';

    const vollstaendig =
        (!heizungFehlt || !!store.heizung) &&
        (!stromkostenFehlt || !!store.stromkosten) &&
        !!store.pvBestand &&
        !!store.eauto &&
        !!store.klimaBestand;

    return (
        <Schritt
            nummer={4}
            gesamt={SCHRITTE_GESAMT}
            titel={SCHRITT_TITEL[3]}
            frage="Wie ist dein Zuhause aktuell mit Energie versorgt?"
            unterzeile="Vier kurze Angaben. Alles, was du nicht weißt, kannst du offen lassen."
        >
            <div className="space-y-5">
                {stromkostenFehlt && (
                    <Gruppe titel="Stromkosten im Monat">
                        {(['bis100', '100-150', '150-250', 'ueber250', 'unbekannt'] as const).map((id) => (
                            <Chip
                                key={id}
                                label={LABEL.stromkosten[id]}
                                selected={store.stromkosten === id}
                                onClick={() => store.setzeWert('stromkosten', id)}
                            />
                        ))}
                    </Gruppe>
                )}

                {heizungFehlt && (
                    <Gruppe titel="Heizung">
                        {(['gas', 'oel', 'fernwaerme', 'waermepumpe', 'nachtspeicher', 'unbekannt'] as const).map((id) => (
                            <Chip
                                key={id}
                                label={LABEL.heizung[id]}
                                selected={store.heizung === id}
                                onClick={() => store.setzeWert('heizung', id)}
                            />
                        ))}
                    </Gruppe>
                )}

                <Gruppe titel="Photovoltaik">
                    {(['keine', 'ohne_speicher', 'mit_speicher', 'unbekannt'] as const).map((id) => (
                        <Chip
                            key={id}
                            label={LABEL.pvBestand[id]}
                            selected={store.pvBestand === id}
                            onClick={() => store.setzeWert('pvBestand', id)}
                        />
                    ))}
                </Gruppe>

                <Gruppe titel="E-Auto">
                    {(['vorhanden', 'geplant', 'nein', 'unbekannt'] as const).map((id) => (
                        <Chip
                            key={id}
                            label={LABEL.eauto[id]}
                            selected={store.eauto === id}
                            onClick={() => store.setzeWert('eauto', id)}
                        />
                    ))}
                </Gruppe>

                <Gruppe titel="Klimaanlage">
                    {(['vorhanden', 'keine', 'unbekannt'] as const).map((id) => (
                        <Chip
                            key={id}
                            label={LABEL.klimaBestand[id]}
                            selected={store.klimaBestand === id}
                            onClick={() => store.setzeWert('klimaBestand', id)}
                        />
                    ))}
                </Gruppe>
            </div>

            <Weiter
                onClick={() => {
                    track('wizard_step', {
                        schritt: 4,
                        heizung: store.heizung,
                        pv_bestand: store.pvBestand,
                        eauto: store.eauto,
                        klima: store.klimaBestand,
                    });
                    store.weiter();
                }}
                disabled={!vollstaendig}
            />
        </Schritt>
    );
}

function Gruppe({ titel, children }: { titel: string; children: React.ReactNode }) {
    return (
        <fieldset>
            <legend className="mb-2 text-sm font-semibold text-navy">{titel}</legend>
            <div className="flex flex-wrap gap-2">{children}</div>
        </fieldset>
    );
}

/** Kompakter als eine volle Kachel, aber weiterhin 48 px hohes Tap-Target. */
function Chip({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={selected}
            className={[
                'min-h-[48px] rounded-[0.5rem] border-2 px-4 text-sm font-semibold transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2',
                selected
                    ? 'border-navy bg-pearl text-navy'
                    : 'border-[rgba(15,40,80,0.12)] bg-white text-steel hover:border-amber/60 hover:text-navy',
            ].join(' ')}
        >
            {label}
        </button>
    );
}
