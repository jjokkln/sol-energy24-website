"use client";

import { Check, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import { KOMPLETT_PAKETE } from '@/config/site';

export interface PricingPackage {
    title: string;
    size: string;
    kwp: string;
    storage: string;
    price: string;
    features: string[];
    recommendedFor: string;
    color: string;
    btnColor: string;
    popular: boolean;
}

/** Ein Paketklick lädt das Paket in den Energie-Check, statt bei null zu starten. */
function paketLink(titel: string) {
    return `/konfigurator?paket=${encodeURIComponent(titel)}`;
}

const NAMEN = ['Paket 1', 'Paket 2', 'Paket 3'];
const GROESSE = ['Klein', 'Mittel', 'Groß'];

/** Pakete aus `src/config/site.ts`. */
const STANDARD_PAKETE: PricingPackage[] = KOMPLETT_PAKETE.pakete.map((p, i) => ({
    title: NAMEN[i],
    size: GROESSE[i],
    kwp: `${p.kwp.toLocaleString('de-DE')} kWp`,
    storage: `${p.speicherKwh} kWh Speicher`,
    price: `${p.festpreis.toLocaleString('de-DE')} €`,
    features: [
        `${p.module} Module ${KOMPLETT_PAKETE.modul}`,
        `Wechselrichter und Speicher: ${KOMPLETT_PAKETE.system}`,
        'Inklusive Montage',
    ],
    recommendedFor: '',
    color: '',
    btnColor: '',
    popular: false,
}));

export function OffersSection({ packages }: { packages?: PricingPackage[] }) {
    const offers = packages && packages.length > 0 ? packages : STANDARD_PAKETE;
    const eigene = offers !== STANDARD_PAKETE;

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: false,
        align: 'center',
        skipSnaps: false,
    });

    const [selectedIndex, setSelectedIndex] = useState(1);

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
    const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        emblaApi.scrollTo(1, true);
        const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
        emblaApi.on('select', onSelect);
        return () => { emblaApi.off('select', onSelect); };
    }, [emblaApi]);

    return (
        <section className="section-pearl py-24 md:py-32 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 md:mb-24">
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[0.5rem] bg-white border border-[rgba(15,40,80,0.08)] text-emerald-700 font-bold text-sm mb-8 shadow-sm">
                        <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        0% Mehrwertsteuer auf private PV-Anlagen
                    </div>
                    <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-6">
                        Unsere <span className="heading-akzent">Komplett-Pakete</span>
                    </h2>
                    <p className="text-lg text-steel max-w-2xl mx-auto leading-loose">
                        Transparente Endpreise inkl. 0% MwSt. (§12 Abs. 3 UStG), alles aus einer Hand.
                        <span className="block text-sm mt-3 text-steel font-medium">
                            {eigene
                                ? '*Alle Preise sind Richtwerte und abhängig von den örtlichen Gegebenheiten.'
                                : KOMPLETT_PAKETE.fussnote}
                        </span>
                    </p>
                </div>

                {/* Mobile Carousel */}
                <div className="md:hidden">
                    <div className="relative">
                        <div className="overflow-hidden cursor-grab active:cursor-grabbing -mx-4" ref={emblaRef}>
                            <div className="flex gap-0 touch-pan-y pt-5">
                                {offers.map((offer, index) => (
                                    <div
                                        key={index}
                                        className="flex-[0_0_85%] min-w-0 px-2 first:pl-6 last:pr-6"
                                    >
                                        <div
                                            className={`rounded-[0.5rem] p-8 shadow-lg relative flex flex-col overflow-visible transition-all ${
                                                offer.popular
                                                    ? 'bg-navy border-t-4 border-amber text-white'
                                                    : 'card-base'
                                            } ${selectedIndex === index ? 'scale-100 shadow-2xl' : 'scale-[0.97] opacity-80'}`}
                                        >
                                            {offer.popular && (
                                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber text-navy px-4 py-1 rounded-[0.5rem] text-sm font-bold shadow-md z-10">
                                                    Meistgewählt
                                                </div>
                                            )}

                                            <div className="mb-5 text-center">
                                                <div className={`text-xs font-bold uppercase tracking-wide mb-1 ${offer.popular ? 'text-white/60' : 'text-steel'}`}>{offer.size}</div>
                                                <h3 className={`text-xl font-bold mb-2 ${offer.popular ? 'text-white' : 'text-navy'}`}>{offer.title}</h3>
                                                <div className={`text-3xl font-bold my-3 ${offer.popular ? 'text-white' : 'text-navy'}`}>{offer.price}</div>
                                                <div className={`text-sm mb-1 ${offer.popular ? 'text-white/80' : 'text-steel'}`}>{offer.kwp} PV-Leistung</div>
                                                <div className={`text-sm ${offer.popular ? 'text-white/80' : 'text-steel'}`}>{offer.storage}</div>
                                            </div>

                                            <div className={`border-t my-4 ${offer.popular ? 'border-white/20' : 'border-[rgba(15,40,80,0.08)]'}`}></div>

                                            <ul className="space-y-3 mb-6 flex-grow">
                                                {offer.features.map((feature, i) => (
                                                    <li key={i} className="flex items-start">
                                                        <Check className={`w-4 h-4 mr-2 flex-shrink-0 mt-0.5 ${offer.popular ? 'text-amber' : 'text-emerald-600'}`} />
                                                        <span className={`text-sm ${offer.popular ? 'text-white/90' : 'text-steel'}`}>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            {offer.recommendedFor && (
                                                <div className={`-mx-6 px-6 py-3 mb-5 text-center rounded-b-none ${offer.popular ? 'bg-white/10 border-t border-white/20' : 'bg-pearl border-t border-[rgba(15,40,80,0.08)]'}`}>
                                                    <div className={`flex items-center justify-center text-xs mb-1 ${offer.popular ? 'text-white/70' : 'text-steel'}`}>
                                                        <Info className="w-3 h-3 mr-1" />
                                                        Empfohlen für
                                                    </div>
                                                    <div className={`font-medium text-sm ${offer.popular ? 'text-white' : 'text-navy'}`}>{offer.recommendedFor}</div>
                                                </div>
                                            )}

                                            <Link
                                                href={paketLink(offer.title)}
                                                data-cta={`paket_${offer.title}`}
                                                className={`w-full py-4 rounded-[0.5rem] font-bold text-center transition-all block shadow-md hover:shadow-lg ${
                                                    offer.popular
                                                        ? 'btn-premium'
                                                        : 'bg-navy text-white hover:bg-navy/90'
                                                }`}
                                            >
                                                Mit diesem Paket weitermachen →
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Dot indicators */}
                        <div className="flex justify-center gap-2 mt-6">
                            {offers.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => scrollTo(index)}
                                    className={`rounded-full transition-all ${selectedIndex === index ? 'w-6 h-2.5 bg-amber' : 'w-2.5 h-2.5 bg-gray-300'}`}
                                    aria-label={`Zu Paket ${index + 1}`}
                                />
                            ))}
                        </div>

                        {/* Arrow hints */}
                        <div className="flex justify-center gap-4 mt-4">
                            <button
                                onClick={scrollPrev}
                                aria-label="Vorheriges Paket"
                                disabled={selectedIndex === 0}
                                className="w-10 h-10 rounded-[0.5rem] card-base shadow-md flex items-center justify-center text-navy hover:text-amber-ink transition-all disabled:opacity-30"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={scrollNext}
                                aria-label="Nächstes Paket"
                                disabled={selectedIndex === offers.length - 1}
                                className="w-10 h-10 rounded-[0.5rem] card-base shadow-md flex items-center justify-center text-navy hover:text-amber-ink transition-all disabled:opacity-30"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Desktop Grid */}
                <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-10 max-w-6xl mx-auto pt-10 pb-5">
                    {offers.map((offer, index) => (
                        <div
                            key={index}
                            className={`rounded-[0.5rem] p-10 relative flex flex-col overflow-visible transition-all ${
                                offer.popular
                                    ? 'bg-navy border-t-4 border-amber z-10 shadow-2xl'
                                    : 'card-base hover:shadow-lg hover:-translate-y-1 mt-4 mb-4'
                            }`}
                        >
                            {offer.popular && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber text-navy px-6 py-1.5 rounded-[0.5rem] text-sm font-bold shadow-lg tracking-wider whitespace-nowrap z-20">
                                    ★ MEISTGEWÄHLT
                                </div>
                            )}

                            <div className="mb-6 text-center">
                                <div className={`text-sm font-bold uppercase tracking-wide mb-2 ${offer.popular ? 'text-white/60' : 'text-steel'}`}>{offer.size}</div>
                                <h3 className={`text-2xl font-bold mb-2 ${offer.popular ? 'text-white' : 'text-navy'}`}>{offer.title}</h3>
                                <div className={`text-4xl font-bold my-4 ${offer.popular ? 'text-white' : 'text-navy'}`}>{offer.price}</div>
                                <div className={`text-sm mb-1 ${offer.popular ? 'text-white/80' : 'text-steel'}`}>{offer.kwp} PV-Leistung</div>
                                <div className={`text-sm ${offer.popular ? 'text-white/80' : 'text-steel'}`}>{offer.storage}</div>
                            </div>

                            <div className={`border-t my-6 ${offer.popular ? 'border-white/20' : 'border-[rgba(15,40,80,0.08)]'}`}></div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {offer.features.map((feature, i) => (
                                    <li key={i} className="flex items-start">
                                        <Check className={`w-5 h-5 mr-3 flex-shrink-0 mt-0.5 ${offer.popular ? 'text-amber' : 'text-emerald-600'}`} />
                                        <span className={`text-sm ${offer.popular ? 'text-white/90' : 'text-steel'}`}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {offer.recommendedFor && (
                                <div className={`-mx-8 px-8 py-4 mb-8 text-center ${offer.popular ? 'bg-white/10 border-t border-white/20' : 'bg-pearl border-t border-[rgba(15,40,80,0.08)]'}`}>
                                    <div className={`flex items-center justify-center text-xs mb-1 ${offer.popular ? 'text-white/70' : 'text-steel'}`}>
                                        <Info className="w-3 h-3 mr-1" />
                                        Empfohlen für
                                    </div>
                                    <div className={`font-medium text-sm ${offer.popular ? 'text-white' : 'text-navy'}`}>{offer.recommendedFor}</div>
                                </div>
                            )}

                            <Link
                                href={paketLink(offer.title)}
                                data-cta={`paket_${offer.title}`}
                                className={`w-full py-4 rounded-[0.5rem] font-bold text-center transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-xl block ${
                                    offer.popular
                                        ? 'btn-premium'
                                        : 'bg-navy text-white hover:bg-navy/90'
                                }`}
                            >
                                Mit diesem Paket weitermachen →
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
