"use client";

import { ArrowRight, Zap, Battery, Cpu, Thermometer } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { einblenden, glied, gruppe } from '@/lib/motion/presets';

export function ProductShowcase() {
    const products = [
        {
            title: "Hochleistungs-Module",
            description: "Glas-Glas Module ab 460 W. Maximale Effizienz auch bei Schwachlicht.",
            specs: ["ab 460 W Leistung", "25 Jahre Garantie", "Full Black Design"],
            icon: <Zap className="w-10 h-10 md:w-12 md:h-12 text-yellow-500 mb-4 drop-shadow-lg" />,
            bgImage: "/modul_sketch.jpeg",
            link: "/produkte/module"
        },
        {
            title: "Intelligente Speicher",
            description: "Modular erweiterbare Batteriesysteme für maximale Unabhängigkeit vom Netz.",
            specs: ["8 bis 24 kWh Kapazität", "Notstromfähig", "10 Jahre Garantie"],
            icon: <Battery className="w-10 h-10 md:w-12 md:h-12 text-primary mb-4 drop-shadow-lg" />,
            bgImage: "/speicher_sketch.jpeg",
            link: "/produkte/speicher"
        },
        {
            title: "Wechselrichter",
            description: "Das Herzstück deiner Anlage. Hocheffizient und per App steuerbar.",
            specs: ["rund 98 % Wirkungsgrad", "Schattenmanagement", "App-Steuerung"],
            icon: <Cpu className="w-10 h-10 md:w-12 md:h-12 text-black mb-4 drop-shadow-lg" />,
            bgImage: "/wechselrichter_sketch.jpeg",
            link: "/produkte/wechselrichter"
        },
        {
            title: "Wallbox / Ladestation",
            description: "Lade dein E-Auto mit eigenem Sonnenstrom. Schnell, sicher und intelligent.",
            specs: ["11kW / 22kW Ladeleistung", "App-Steuerung", "Überschussladen"],
            icon: <Zap className="w-10 h-10 md:w-12 md:h-12 text-green-600 mb-4 drop-shadow-lg" />,
            bgImage: "/wallbox_sketch.jpeg",
            link: "/produkte/wallbox"
        },
        {
            title: "Wärmepumpe",
            description: "Heizen mit eigenem Sonnenstrom – zusammen mit deiner Photovoltaik ausgelegt.",
            specs: ["Auslegung nach Heizlast", "Förderfähig über die BEG", "Ein Termin statt drei"],
            icon: <Thermometer className="w-10 h-10 md:w-12 md:h-12 text-red-500 mb-4 drop-shadow-lg" />,
            bgImage: "/waermepumpe.jpg",
            link: "/leistungen/waermepumpe"
        }
    ];

    // Fünf Karten: oben drei, unten zwei in doppelter Breite. Auf dem Tablet
    // zwei Spalten, die fünfte Karte läuft über die ganze Breite.
    const spalte = (index: number) =>
        index < 3
            ? "lg:col-span-2"
            : index === 4
              ? "md:col-span-2 lg:col-span-3"
              : "lg:col-span-3";

    return (
        <section className="section-pearl py-24 md:py-32">
            <div className="container mx-auto px-4">
                <div className="text-center mb-24">
                    <motion.div
                        {...einblenden()}
                    >
                        <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-6">
                            Premium Hardware für <span className="heading-akzent">dein Zuhause</span>
                        </h2>
                        <p className="text-lg text-steel max-w-2xl mx-auto leading-loose">
                            Wir setzen ausschließlich auf marktführende Technologiepartner, um dir Langlebigkeit und Höchstleistung zu garantieren.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8"
                    {...gruppe}
                >
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            className={`card-base rounded-[0.5rem] p-10 transition-all relative overflow-hidden group min-h-[460px] ${spalte(index)}`}
                            {...glied}
                            whileHover={{ y: -4 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        >
                            {/* Background Image with gradient overlay */}
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={product.bgImage}
                                    alt=""
                                    fill
                                    className="object-cover opacity-30 group-hover:opacity-20 transition-opacity duration-(--dauer-mittel)"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                />
                            </div>
                            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-white via-white/90 to-white/70" />

                            <div className="relative z-10 flex flex-col h-full">
                                {product.icon}
                                <h3 className="text-2xl font-bold text-navy mb-2">{product.title}</h3>
                                <p className="text-steel mb-6 flex-grow">{product.description}</p>

                                <ul className="mb-8 space-y-2">
                                    {product.specs.map((spec, i) => (
                                        <li key={i} className="flex items-center text-sm font-medium text-steel">
                                            <span className="w-1.5 h-1.5 bg-amber rounded-full mr-2 flex-shrink-0"></span>
                                            {spec}
                                        </li>
                                    ))}
                                </ul>

                                {/* Die ganze Karte ist klickbar: `after` deckt sie samt Innenabstand (p-10) ab.
                                    Es bleibt ein einziger Link, für Tastatur und Screenreader. */}
                                <Link href={product.link} className="flex items-center font-bold text-navy group-hover:text-amber-ink transition-colors mt-auto after:absolute after:-inset-10 after:content-['']">
                                    Mehr erfahren<span className="sr-only"> über {product.title}</span> <ArrowRight className="ml-2 w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
