"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { aufklappen, einblenden } from '@/lib/motion/presets';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sun, Battery, Wallet, ArrowRight, Calculator, ChevronDown, TrendingUp, Zap } from 'lucide-react';
import Link from 'next/link';
import { schnellrechnung, euro, aufHundert } from '@/lib/energie-check/berechnung';
import { ANNAHMEN } from '@/lib/energie-check/constants';
import { track } from '@/lib/tracking';

export function ROICalculator() {
    const [consumption, setConsumption] = useState([5000]);
    const [electricityPrice, setElectricityPrice] = useState([0.40]);
    const [showCalculation, setShowCalculation] = useState(false);

    const r = schnellrechnung(consumption[0], electricityPrice[0]);

    // Die Eingaben werden an den Energie-Check übergeben, damit der Besucher
    // sie nicht ein zweites Mal macht.
    const weiterLink = `/konfigurator?verbrauch=${consumption[0]}&strompreis=${electricityPrice[0]}`;

    return (
        <section className="section-white py-12 md:py-20" id="rechner">
            <div className="container mx-auto px-4">
                <div className="mb-8 text-center md:mb-12">
                    <h2 className="font-heading mb-3 text-2xl font-bold text-navy md:mb-4 md:text-5xl">
                        Lohnt sich Solar für mich?
                    </h2>
                    <p className="mx-auto max-w-2xl text-base text-steel md:text-lg">
                        Berechne dein Einsparpotenzial in wenigen Sekunden.
                    </p>
                </div>

                <div className="mx-auto grid grid-cols-1 max-w-5xl items-stretch gap-6 md:grid-cols-2 md:gap-8">
                    {/* Eingaben */}
                    <Card className="card-pearl border-0 shadow-none">
                        <CardHeader className="hidden pb-4 md:block md:pb-6">
                            <CardTitle className="text-lg md:text-xl">Deine Daten</CardTitle>
                            <CardDescription className="text-black">Passe die Werte an deinen Haushalt an.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6 md:space-y-8">
                            <div className="space-y-3 md:space-y-4">
                                <div className="mb-1 flex items-center justify-between md:mb-0">
                                    <span className="text-xs font-medium text-navy md:text-base">Jährlicher Stromverbrauch</span>
                                    <span className="rounded-md bg-amber/20 px-2 py-0.5 text-xs font-bold text-navy md:px-3 md:py-1 md:text-base">
                                        {consumption[0].toLocaleString('de-DE')} kWh
                                    </span>
                                </div>
                                <Slider
                                    value={consumption}
                                    onValueChange={setConsumption}
                                    min={1000}
                                    max={15000}
                                    step={100}
                                    className="py-4"
                                    aria-label="Jährlicher Stromverbrauch in Kilowattstunden"
                                />
                                <div className="hidden justify-between text-xs font-medium text-black md:flex">
                                    <span>Single (1.500)</span>
                                    <span>Familie (4.000)</span>
                                    <span>Großfamilie/E-Auto (10.000+)</span>
                                </div>
                            </div>

                            <div className="space-y-3 md:space-y-4">
                                <div className="mb-1 flex items-center justify-between md:mb-0">
                                    <span className="text-xs font-medium text-navy md:text-base">Aktueller Strompreis</span>
                                    <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-bold text-navy md:px-3 md:py-1 md:text-base">
                                        {electricityPrice[0].toFixed(2)} €/kWh
                                    </span>
                                </div>
                                <Slider
                                    value={electricityPrice}
                                    onValueChange={setElectricityPrice}
                                    min={0.25}
                                    max={0.70}
                                    step={0.01}
                                    aria-label="Aktueller Strompreis je Kilowattstunde"
                                />
                            </div>

                            <div className="hidden space-y-2.5 rounded-[0.5rem] border border-[rgba(15,40,80,0.08)] bg-white p-3 md:block md:space-y-3 md:p-4">
                                <div className="flex items-start gap-2.5 md:gap-3">
                                    <Battery className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber md:h-5 md:w-5" />
                                    <p className="text-xs text-steel md:text-sm">
                                        Gerechnet mit einer Anlage samt <strong>{r.speicherKwh} kWh Stromspeicher</strong>,
                                        ausgelegt auf deinen Verbrauch (rund 70 % Autarkie).
                                    </p>
                                </div>
                                <div className="flex items-start gap-2.5 md:gap-3">
                                    <Sun className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber md:h-5 md:w-5" />
                                    <p className="text-xs text-steel md:text-sm">
                                        <strong>0 % MwSt.</strong> auf private PV-Anlagen seit 01.01.2023 – du zahlst den Nettopreis.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Ergebnis */}
                    <Card className="relative overflow-hidden border-0 bg-navy text-white shadow-xl">
                        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-amber/10 blur-3xl" />

                        <CardHeader className="pb-4 md:pb-6">
                            <CardTitle className="flex items-center gap-2 text-xl font-extrabold text-white md:text-2xl">
                                <Wallet className="h-5 w-5 md:h-6 md:w-6" />
                                Dein Einsparpotenzial
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="relative z-10 space-y-4 md:space-y-6">
                            {/* Hauptzahl: der Monatsvergleich, nicht die Amortisation. */}
                            <motion.div
                                className="rounded-[0.5rem] border border-white/10 bg-white/10 p-4"
                                {...einblenden()}
                            >
                                <p className="text-xs text-white/80">Deine Stromkosten pro Monat</p>
                                <p className="mt-1 flex flex-wrap items-baseline gap-2">
                                    <span className="text-2xl font-bold text-white/60 line-through">
                                        {euro(r.kostenHeuteMonat)}
                                    </span>
                                    <span className="text-white/60">→</span>
                                    <span className="text-3xl font-extrabold text-amber md:text-4xl">
                                        ca. {euro(r.reststromMonat)}
                                    </span>
                                </p>
                                <p className="mt-1.5 text-xs text-white/80">
                                    Rest-Strombezug nach Eigenverbrauch. Was du sparst, spürst du monatlich —
                                    nicht erst nach der Amortisation.
                                </p>
                            </motion.div>

                            <div className="grid grid-cols-2 gap-3 md:gap-4">
                                <div className="rounded-[0.5rem] border border-white/10 bg-white/10 p-3 md:p-4">
                                    <p className="text-xs text-white/90">Ersparnis / Jahr</p>
                                    <p className="mt-1 text-2xl font-bold text-white">{euro(aufHundert(r.ersparnisJahr))}</p>
                                </div>
                                <div className="rounded-[0.5rem] border border-white/10 bg-white/10 p-3 md:p-4">
                                    <p className="flex items-center gap-1.5 text-xs text-white/90">
                                        <TrendingUp className="h-3.5 w-3.5 text-amber" /> In 20 Jahren
                                    </p>
                                    <p className="mt-1 text-2xl font-extrabold text-amber">
                                        {euro(aufHundert(r.ersparnis20Jahre))}
                                    </p>
                                    <p className="mt-0.5 text-[10px] text-white/80 md:text-xs">inkl. 3 % jährl. Preissteigerung</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-xs text-gray-300 md:text-sm">
                                <span className="flex items-center gap-1.5">
                                    <Zap className="h-3.5 w-3.5 text-amber" />
                                    Passende Anlage
                                </span>
                                <span className="text-xs font-bold text-white md:text-sm">
                                    {r.kwp.toLocaleString('de-DE')} kWp + {r.speicherKwh} kWh
                                </span>
                            </div>

                            <p className="text-center text-[10px] text-white/80 md:text-xs">
                                * Unverbindliche Schätzung. Tatsächliche Erträge hängen von Dachausrichtung und Standort ab.
                            </p>

                            <button
                                onClick={() => setShowCalculation(!showCalculation)}
                                aria-expanded={showCalculation}
                                className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-2 text-xs text-white transition-colors hover:border-white/20 hover:text-amber md:text-sm"
                            >
                                <Calculator className="h-3.5 w-3.5 text-amber md:h-4 md:w-4" />
                                <span>Berechnungslogik anzeigen</span>
                                <ChevronDown className={`h-3.5 w-3.5 transition-transform md:h-4 md:w-4 ${showCalculation ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {showCalculation && (
                                    <motion.div
                                        {...aufklappen}
                                        className="overflow-hidden"
                                    >
                                        <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3 text-[10px] text-gray-400 md:space-y-3 md:p-4 md:text-xs">
                                            <h3 className="mb-2 text-xs font-bold text-gray-200 md:text-sm">So rechnen wir</h3>
                                            <p><strong className="text-gray-300">Anlagengröße:</strong> auf deinen Verbrauch ausgelegt = {r.kwp.toLocaleString('de-DE')} kWp</p>
                                            <p><strong className="text-gray-300">Jahresproduktion:</strong> {r.kwp.toLocaleString('de-DE')} kWp × {ANNAHMEN.ertragProKwp} kWh/kWp = {Math.round(r.produktion).toLocaleString('de-DE')} kWh</p>
                                            <p><strong className="text-gray-300">Eigenverbrauch (70 %):</strong> {Math.round(r.eigenverbrauch).toLocaleString('de-DE')} kWh</p>
                                            <p><strong className="text-gray-300">Netzeinspeisung:</strong> {Math.round(r.einspeisung).toLocaleString('de-DE')} kWh, ohne Einspeisevergütung gerechnet</p>
                                            <div className="my-1.5 border-t border-white/10 pt-1.5">
                                                <p><strong className="text-gray-300">Ersparnis 1. Jahr:</strong> {euro(aufHundert(r.ersparnisJahr))}</p>
                                                <p><strong className="text-gray-300">Geschätzte Systemkosten:</strong> {euro(aufHundert(r.systempreis))}</p>
                                                <p><strong className="text-gray-300">Amortisation:</strong> ca. {r.amortisationJahre.toFixed(1).replace('.', ',')} Jahre</p>
                                            </div>
                                            <p className="italic">
                                                Ohne Förderung, ohne Finanzierung, ohne Wertsteigerung der Immobilie gerechnet.
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="pt-1 md:pt-2">
                                <Link
                                    href={weiterLink}
                                    onClick={() =>
                                        track('calculator_handoff', {
                                            verbrauch: consumption[0],
                                            strompreis: electricityPrice[0],
                                        })
                                    }
                                >
                                    <Button className="h-12 w-full rounded-[0.5rem] bg-gradient-to-br from-amber to-amber-dark text-base font-bold text-black shadow-[0_4px_16px_rgba(232,160,32,0.30)] md:h-14 md:text-lg">
                                        Mit meinen Werten weitermachen
                                        <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                                    </Button>
                                </Link>
                                <p className="mt-2 text-center text-[10px] text-white/70 md:text-xs">
                                    Wir übernehmen deine Angaben — es bleiben nur noch wenige Fragen.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
