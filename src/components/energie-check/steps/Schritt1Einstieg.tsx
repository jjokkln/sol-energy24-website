'use client';

import React from 'react';
import { Euro, Flame, Droplet, Snowflake, Sun, HelpCircle, Thermometer } from 'lucide-react';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { LABEL, SCHRITTE_GESAMT, SCHRITT_TITEL } from '@/lib/energie-check/constants';
import { kostenIn20Jahren, monatsbetrag, euro, aufHundert } from '@/lib/energie-check/berechnung';
import { MicroFeedback, Option, Schritt, Weiter } from '../ui';
import { track } from '@/lib/tracking';
import { FOERDERUNG } from '@/lib/energie-check/foerderung';

/**
 * Der Einstieg. Vier Varianten, je nachdem über welche Anzeige der Besucher
 * kommt (`?start=`) — der weitere Verlauf ist identisch.
 */
export function Schritt1Einstieg({ onBestpreis }: { onBestpreis: () => void }) {
    const store = useEnergieCheckStore();
    const { einstieg } = store;

    const gemeinsam = {
        nummer: 1,
        gesamt: SCHRITTE_GESAMT,
        titel: SCHRITT_TITEL[0],
    };

    function weiter(feld: string, wert: string) {
        track('wizard_start', { einstieg, erste_antwort: `${feld}:${wert}` });
        store.weiter();
    }

    if (einstieg === 'waermepumpe') {
        return (
            <Schritt {...gemeinsam} titel="Deine Heizung" frage="Womit heizt du aktuell?">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(['gas', 'oel', 'nachtspeicher', 'fernwaerme', 'waermepumpe', 'unbekannt'] as const).map((id) => (
                        <Option
                            key={id}
                            label={LABEL.heizung[id]}
                            icon={id === 'gas' ? Flame : id === 'oel' ? Droplet : id === 'unbekannt' ? HelpCircle : Thermometer}
                            selected={store.heizung === id}
                            onClick={() => store.setzeWert('heizung', id)}
                        />
                    ))}
                </div>

                {store.heizung && (
                    <MicroFeedback>
                        {['gas', 'oel', 'nachtspeicher'].includes(store.heizung) ? (
                            <>
                                <strong>Gute Ausgangslage.</strong> Wer eine alte fossile Heizung oder einen
                                Nachtspeicher ersetzt, hat bei der BEG-Förderung die besten Karten.{' '}
                                {FOERDERUNG.freigegeben
                                    ? `Aktuell sind bis zu ${FOERDERUNG.maximalsatz} % Zuschuss möglich (Stand ${FOERDERUNG.stand}, unverbindlich).`
                                    : 'Wie hoch dein Zuschuss ausfällt, rechnen wir dir aus. Den Antrag stellst du selbst.'}
                            </>
                        ) : (
                            <>Wir prüfen, was in deinem Fall sinnvoll ist — und ob ein Zuschuss infrage kommt.</>
                        )}
                    </MicroFeedback>
                )}

                <Weiter onClick={() => weiter('heizung', store.heizung)} disabled={!store.heizung} />
            </Schritt>
        );
    }

    if (einstieg === 'klima') {
        return (
            <Schritt {...gemeinsam} titel="Dein Kühlbedarf" frage="Wie viele Räume willst du kühlen?">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(['einer', 'zweiDrei', 'vierPlus', 'unbekannt'] as const).map((id) => (
                        <Option
                            key={id}
                            label={LABEL.raeume[id]}
                            icon={id === 'unbekannt' ? HelpCircle : Snowflake}
                            selected={store.raeume === id}
                            onClick={() => store.setzeWert('raeume', id)}
                        />
                    ))}
                </div>

                {store.raeume && (
                    <MicroFeedback>
                        Eine Klimaanlage kühlt genau dann am meisten, wenn deine Dachfläche am meisten
                        Strom liefert. Deshalb sehen wir uns beides zusammen an.
                    </MicroFeedback>
                )}

                <Weiter onClick={() => weiter('raeume', store.raeume)} disabled={!store.raeume} />
            </Schritt>
        );
    }

    if (einstieg === 'speicher') {
        return (
            <Schritt {...gemeinsam} titel="Deine Anlage" frage="Wie groß ist deine bestehende Anlage?">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(['bis5', '5bis10', 'ueber10', 'unbekannt'] as const).map((id) => (
                        <Option
                            key={id}
                            label={LABEL.anlagenGroesse[id]}
                            icon={id === 'unbekannt' ? HelpCircle : Sun}
                            selected={store.anlagenGroesse === id}
                            onClick={() => {
                                store.setzeWert('anlagenGroesse', id);
                                if (!store.pvBestand) store.setzeWert('pvBestand', 'ohne_speicher');
                            }}
                        />
                    ))}
                </div>

                {store.anlagenGroesse && (
                    <MicroFeedback>
                        Ohne Speicher wandern typischerweise <strong>60 bis 70 % deiner Erzeugung</strong> ins
                        Netz — vergütet mit wenigen Cent, während du abends teuer zurückkaufst.
                    </MicroFeedback>
                )}

                <Weiter onClick={() => weiter('anlagenGroesse', store.anlagenGroesse)} disabled={!store.anlagenGroesse} />
            </Schritt>
        );
    }

    // Standardpfad: die Stromrechnung. Niedrigste Hürde, größter Aha-Effekt.
    const betrag = monatsbetrag(store);
    return (
        <Schritt {...gemeinsam} frage="Was zahlst du aktuell im Monat für Strom?">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(['bis100', '100-150', '150-250', 'ueber250', 'unbekannt'] as const).map((id) => (
                    <Option
                        key={id}
                        label={LABEL.stromkosten[id]}
                        icon={id === 'unbekannt' ? HelpCircle : Euro}
                        selected={store.stromkosten === id}
                        onClick={() => store.setzeWert('stromkosten', id)}
                        className={id === 'unbekannt' ? 'sm:col-span-2' : undefined}
                    />
                ))}
            </div>

            {store.stromkosten && (
                <MicroFeedback>
                    {betrag ? (
                        <>
                            Bei {euro(betrag)} im Monat zahlst du in den nächsten 20 Jahren rund{' '}
                            <strong className="text-base">{euro(aufHundert(kostenIn20Jahren(betrag)))}</strong> an
                            deinen Stromversorger — bei 3 % jährlicher Preissteigerung. Geld, das
                            weg ist.
                        </>
                    ) : (
                        <>
                            Kein Problem — der Betrag steht auf deiner letzten Jahresabrechnung. Wir
                            rechnen so lange mit einem typischen Haushalt und schärfen es später nach.
                        </>
                    )}
                </MicroFeedback>
            )}

            <Weiter onClick={() => weiter('stromkosten', store.stromkosten)} disabled={!store.stromkosten} />

            <p className="mt-5 text-sm text-steel">
                <button
                    type="button"
                    onClick={onBestpreis}
                    className="inline-flex min-h-[44px] items-center underline underline-offset-4 transition-colors hover:text-navy"
                >
                    Du hast schon ein Angebot? → Direkt vergleichen lassen
                </button>
            </p>
        </Schritt>
    );
}
