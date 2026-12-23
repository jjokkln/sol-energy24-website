import React from 'react';
import { EnergieCheck } from '@/components/energie-check/EnergieCheck';

/**
 * Der Energie-Check auf der Startseite. Es ist dieselbe Komponente wie unter
 * /konfigurator und derselbe Store — wer hier Schritt 1 beantwortet und
 * danach auf /konfigurator landet, behält seinen Fortschritt.
 */
export function LandingPageConfigurator() {
    return (
        <section id="energie-check" className="section-navy overflow-hidden py-12 sm:py-24">
            <div className="container relative z-10 mx-auto px-4">
                <div className="mx-auto mb-8 max-w-3xl text-center">
                    <h2 className="font-heading text-2xl font-bold text-white md:text-4xl">
                        Was kostet deine Energielösung?
                    </h2>
                    <p className="mt-3 text-base text-white/75 md:text-lg">
                        Finde es in 2 Minuten heraus — mit Preisrahmen, bevor du Kontaktdaten hinterlässt.
                    </p>
                </div>

                <div className="mx-auto max-w-6xl overflow-hidden rounded-[0.5rem] bg-white shadow-2xl">
                    <EnergieCheck />
                </div>
            </div>
        </section>
    );
}
