'use client';

import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { autarkieMitWaermepumpe, WAERMEPUMPE, type Ausbau } from '@/lib/energie-check/autarkie';

const STUFEN: { id: Ausbau; label: string }[] = [
    { id: 'nur-wp', label: 'Nur Wärmepumpe' },
    { id: 'solar', label: 'mit Solaranlage' },
    { id: 'solar-speicher', label: 'mit Solar und Speicher' },
];

const zahl = (n: number) => n.toLocaleString('de-DE');

export function AutarkieRechner() {
    const [haushalt, setHaushalt] = useState([4000]);
    const [heizung, setHeizung] = useState([20000]);
    const [ausbau, setAusbau] = useState<Ausbau>('solar-speicher');
    const e = autarkieMitWaermepumpe(haushalt[0], heizung[0], ausbau);

    const anteile = [
        { name: 'Wärme aus der Luft', wert: e.umwelt, farbe: 'bg-sky-300' },
        { name: 'Strom vom eigenen Dach', wert: e.solar, farbe: 'bg-amber' },
        { name: 'Strom aus dem Netz', wert: e.netz, farbe: 'bg-white/30' },
    ];

    return (
        <section id="autarkie" className="scroll-mt-20 bg-white">
            <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
                <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">Wie unabhängig wirst du?</h2>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-steel">
                    Mit Gas oder Öl kaufst du deine Wärme komplett zu. Schieb die Regler auf deine Werte und sieh, was sich ändert.
                </p>

                <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:gap-12">
                    <div className="space-y-8">
                        <Regler titel="Gas- oder Ölverbrauch im Jahr" wert={heizung} setzen={setHeizung} min={5000} max={40000} schritt={1000} hinweis="Steht auf deiner Abrechnung. 1 Liter Heizöl entspricht rund 10 kWh." />
                        <Regler titel="Haushaltsstrom im Jahr" wert={haushalt} setzen={setHaushalt} min={1500} max={10000} schritt={100} />
                        <fieldset>
                            <legend className="font-semibold text-navy">Ausbau</legend>
                            <div className="mt-3 grid gap-2 sm:grid-cols-3">
                                {STUFEN.map((s) => (
                                    <label key={s.id} className="flex min-h-12 cursor-pointer items-center justify-center rounded-[0.5rem] border border-navy/25 px-3 py-2 text-center text-sm font-semibold leading-tight text-navy transition-colors hover:border-navy/60 has-checked:border-navy has-checked:bg-navy has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy">
                                        <input type="radio" name="ausbau" value={s.id} checked={ausbau === s.id} onChange={() => setAusbau(s.id)} className="sr-only" />
                                        {s.label}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    </div>

                    <div className="flex flex-col justify-center rounded-[0.5rem] bg-navy-deep p-6 text-white md:p-8">
                        <p aria-live="polite" className="text-lg leading-snug">
                            <span className="block font-heading text-6xl font-bold tabular-nums">{e.autarkie} %</span>
                            <span className="mt-2 block">deiner Energie für Strom und Wärme kaufst du nicht mehr zu.</span>
                        </p>
                        <div className="mt-6 flex h-4 gap-0.5 overflow-hidden rounded-full" aria-hidden>
                            {anteile.filter((a) => a.wert > 0).map((a) => (
                                <div key={a.name} className={a.farbe} style={{ width: `${a.wert}%` }} />
                            ))}
                        </div>
                        <dl className="mt-5 space-y-2">
                            {anteile.map((a) => (
                                <div key={a.name} className="flex items-center gap-3">
                                    <span className={`h-3 w-3 shrink-0 rounded-full ${a.farbe}`} aria-hidden />
                                    <dt>{a.name}</dt>
                                    <dd className="ml-auto font-semibold tabular-nums">{a.wert} %</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-5 border-t border-white/20 pt-4 text-sm leading-relaxed text-white/80">
                            Die Wärmepumpe braucht dafür rund {zahl(Math.round(e.stromWaermepumpeKwh / 100) * 100)} kWh Strom im Jahr.
                            {ausbau !== 'nur-wp' && ` Von deinem gesamten Strom kommen etwa ${e.stromAutarkie} % vom eigenen Dach.`}
                        </p>
                    </div>
                </div>

                <p className="mt-6 max-w-3xl text-sm leading-relaxed text-steel">
                    Unverbindliche Schätzung mit Durchschnittswerten: Aus 1 kWh Strom werden {zahl(WAERMEPUMPE.jahresarbeitszahl)} kWh Wärme
                    (mittlerer Messwert des Fraunhofer ISE für Luft-Wasser-Wärmepumpen im Bestand, 2025). Im Winter liefert das Dach weniger,
                    das ist eingerechnet. Dein Wert hängt von Haus, Heizkörpern und Anlagengröße ab.
                </p>
            </div>
        </section>
    );
}

function Regler(p: { titel: string; wert: number[]; setzen: (w: number[]) => void; min: number; max: number; schritt: number; hinweis?: string }) {
    return (
        <div>
            <div className="flex items-baseline justify-between gap-4 text-navy">
                <span className="font-semibold">{p.titel}</span>
                <span className="whitespace-nowrap text-lg font-bold tabular-nums">{zahl(p.wert[0])} kWh</span>
            </div>
            <Slider value={p.wert} onValueChange={p.setzen} min={p.min} max={p.max} step={p.schritt} className="mt-2 py-3 [&>span:first-child]:bg-navy/15" aria-label={`${p.titel} in Kilowattstunden`} />
            {p.hinweis && <p className="mt-1 text-sm text-steel">{p.hinweis}</p>}
        </div>
    );
}
