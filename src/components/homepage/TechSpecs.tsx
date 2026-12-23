"use client";

import { CheckCircle2, Zap, Wifi, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { einblenden, glied, gruppe } from '@/lib/motion/presets';

export function TechSpecs() {
    const specs = [
        {
            icon: <Zap className="w-8 h-8 text-yellow-400" />,
            title: "Maximale Effizienz",
            description: "Unsere N-Type TOPCon Zellen erreichen Wirkungsgrade von über 22%, selbst bei diffuser Einstrahlung."
        },
        {
            icon: <Wifi className="w-8 h-8 text-sky-400" />,
            title: "Smart Monitoring",
            description: "Überwache deine Produktion und Verbrauch in Echtzeit per App. Jederzeit und überall."
        },
        {
            icon: <Shield className="w-8 h-8 text-green-400" />,
            title: "Sicherheit First",
            description: "Integrierte Lichtbogenerkennung und automatische Abschaltung sorgen für maximale Sicherheit auf deinem Dach."
        }
    ];

    return (
        <section className="bg-slate-900 text-white min-h-[600px] overflow-hidden relative flex items-center">
            {/* Desktop Image - Left Half */}
            <div className="hidden lg:flex absolute inset-y-0 left-0 w-[45%] z-0 items-end justify-center px-16">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/technology.png"
                    alt="Intelligente Solartechnologie"
                    className="max-h-[90%] max-w-[420px] w-auto object-contain drop-shadow-2xl"
                />
                {/* Gradient fade to text area */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent from-70% to-slate-900" />
            </div>

            <div className="container mx-auto px-4 relative z-10 py-12 md:py-24">
                <div className="flex flex-col lg:flex-row items-center justify-end">
                    <div className="lg:w-1/2 lg:pl-16">
                        <motion.div
                            {...einblenden()}
                        >
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                                Technologie, die <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-yellow-400">mitdenkt.</span>
                            </h2>
                            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                                Wir verbauen nicht einfach nur Solaranlagen. Wir installieren ein intelligentes Energie-Ökosystem, das sich deinen Bedürfnissen anpasst und deine Stromkosten aktiv senkt.
                            </p>
                        </motion.div>

                        <motion.ul
                            className="space-y-6"
                            {...gruppe}
                        >
                            {specs.map((spec, index) => (
                                <motion.li key={index} className="flex items-start" {...glied}>
                                    <div className="mr-6 p-3 bg-slate-800 rounded-lg shadow-lg shrink-0">
                                        {spec.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-white">{spec.title}</h3>
                                        <p className="text-slate-400">{spec.description}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </motion.ul>

                        {/* Mobile Image */}
                        <motion.div
                            className="lg:hidden mt-12 flex justify-center"
                            {...einblenden(3)}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/technology.png"
                                alt="Intelligente Solartechnologie"
                                className="max-w-[280px] w-full h-auto object-contain drop-shadow-2xl"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
