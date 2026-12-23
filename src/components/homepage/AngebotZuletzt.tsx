'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { einblenden } from '@/lib/motion/presets';
import { ArrowRight } from 'lucide-react';
import { BESTPREIS_GARANTIE } from '@/config/site';

/**
 * Gegen den „ich hol mir erstmal ein paar Angebote"-Reflex kämpft man nicht
 * an, man nutzt ihn.
 *
 * Das Versprechen „wir unterbieten" erscheint erst, wenn die Bedingungen der
 * Bestpreis-Garantie freigegeben sind — eine Garantie ohne veröffentlichte
 * Bedingungen ist ein Abmahnrisiko. Ohne Freigabe bleibt die ehrliche,
 * ebenfalls starke Variante: der Vergleich.
 */
export function AngebotZuletzt() {
    const mitGarantie = BESTPREIS_GARANTIE.freigegeben;

    return (
        <section className="section-pearl py-20 md:py-28">
            <div className="container mx-auto px-4">
                <motion.div
                    {...einblenden()}
                    className="mx-auto max-w-3xl"
                >
                    <h2 className="font-heading text-3xl font-bold text-navy md:text-5xl">
                        Hol dir unser Angebot zuletzt.
                    </h2>

                    <p className="mt-5 text-lg leading-relaxed text-steel">
                        Du sammelst gerade Angebote? Gut so, das solltest du auch. Schick uns einfach
                        das beste, das du bekommen hast.
                    </p>

                    <p className="mt-4 text-lg leading-relaxed text-navy">
                        {mitGarantie ? (
                            <strong>Ist es vergleichbar und günstiger, unterbieten wir es.</strong>
                        ) : (
                            <strong>Wir vergleichen es ehrlich mit unserem.</strong>
                        )}{' '}
                        Ist es nicht vergleichbar, sagen wir dir, woran das liegt — welche Modulklasse,
                        welche Garantie, welche Montageart dahintersteckt.
                    </p>

                    <p className="mt-4 text-steel">Du kannst dabei nichts verlieren.</p>

                    <Link
                        href="/konfigurator"
                        data-cta="angebot_zuletzt"
                        className="btn-premium mt-8 inline-flex min-h-[56px] items-center gap-2 rounded-[0.5rem] px-8 text-base font-bold"
                    >
                        Angebot vergleichen lassen <ArrowRight className="h-5 w-5" />
                    </Link>

                    {mitGarantie && (
                        <details className="mt-8 rounded-[0.5rem] border border-[rgba(15,40,80,0.12)] bg-white p-5">
                            <summary className="cursor-pointer font-semibold text-navy">
                                Was heißt „vergleichbar"?
                            </summary>
                            <ul className="ml-5 mt-3 list-disc space-y-1.5 text-sm text-steel">
                                {BESTPREIS_GARANTIE.bedingungen.map((b) => (
                                    <li key={b}>{b}</li>
                                ))}
                            </ul>
                        </details>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
