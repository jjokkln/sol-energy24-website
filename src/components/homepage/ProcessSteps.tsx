"use client";

import { MousePointerClick, Wrench, Sun, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { einblenden, glied, gruppe } from '@/lib/motion/presets';
import { DAUER, EASE, staffel } from '@/lib/motion/tokens';

export function ProcessSteps() {
    const steps = [
        {
            id: 1,
            icon: <MousePointerClick className="w-8 h-8 md:w-10 md:h-10 text-sky-500" />,
            title: "Beratung & Planung",
            description: "Konfiguriere deine Anlage online oder ruf uns an. Wir besichtigen dein Dach, prüfen die Statik und erstellen dein individuelles Angebot.",
            time: "1 Woche"
        },
        {
            id: 2,
            icon: <FileCheck className="w-8 h-8 md:w-10 md:h-10 text-emerald-500" />,
            title: "Netzanmeldung",
            description: "Wir übernehmen die Anmeldung beim Netzbetreiber und kümmern uns um alle Formalitäten – du musst nichts tun.",
            time: "1-2 Wochen"
        },
        {
            id: 3,
            icon: <Wrench className="w-8 h-8 md:w-10 md:h-10 text-black" />,
            title: "Installation",
            description: "Unser eigenes Montageteam installiert deine Anlage fachgerecht. Die Dachmontage dauert meist nur 1-2 Tage.",
            time: "1-2 Tage Montage"
        },
        {
            id: 4,
            icon: <Sun className="w-8 h-8 md:w-10 md:h-10 text-yellow-500" />,
            title: "Einweisung & Start",
            description: "Du erhältst eine persönliche Einweisung, App-Setup und Monitoring-Erklärung. Ab jetzt produzierst du deinen eigenen Strom!",
            time: "Sofort nach Freigabe"
        }
    ];

    return (
        <section className="section-white py-24 md:py-32">
            <div className="container mx-auto px-4">
                <motion.div
                    {...einblenden()}
                    className="text-center mb-16 md:mb-24"
                >
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy mb-6">
                        In 4 Schritten zur eigenen Solaranlage
                    </h2>
                    <p className="text-base md:text-lg text-steel max-w-2xl mx-auto leading-loose">
                        Von der ersten Anfrage bis zum eigenen Solarstrom – in der Regel innerhalb von 4-7 Wochen.
                    </p>
                </motion.div>

                {/* Mobile: Vertical Steps */}
                <motion.div
                    className="flex flex-col gap-10 md:hidden max-w-md mx-auto"
                    {...gruppe}
                >
                    {steps.map((step, idx) => (
                        <motion.div key={step.id} {...glied} className="flex gap-5 items-start">
                            {/* Left: number + vertical line */}
                            <div className="flex flex-col items-center flex-shrink-0">
                                <div className="w-16 h-16 rounded-[0.5rem] card-pearl flex items-center justify-center shadow-sm">
                                    {step.icon}
                                </div>
                                {idx < steps.length - 1 && (
                                    <div className="w-[1px] h-12 bg-amber/40 mt-3" />
                                )}
                            </div>
                            {/* Right: content */}
                            <div className="pb-4 pt-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="font-heading text-xs font-bold text-steel uppercase">{step.id}.</span>
                                    <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                                </div>
                                <span className="text-xs font-bold text-amber-ink bg-amber/10 px-3 py-1 rounded-[0.5rem] mb-3 inline-block">{step.time}</span>
                                <p className="text-steel text-sm leading-relaxed mt-1">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Desktop: Horizontal Steps */}
                <motion.div
                    className="relative hidden md:grid md:grid-cols-4 gap-10 max-w-7xl mx-auto"
                    {...gruppe}
                >
                    {/* Connector Line */}
                    <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        whileInView={{ scaleX: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: DAUER.lang, delay: staffel(3), ease: EASE.wechsel }}
                        className="absolute top-[52px] left-[12%] right-[12%] h-[1px] bg-amber opacity-40 origin-left"
                    ></motion.div>

                    {steps.map((step) => (
                        <motion.div key={step.id} {...glied} className="flex flex-col items-center text-center relative mx-4">
                            <motion.div
                                whileHover={{ scale: 1.05, y: -5 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                className="relative z-10 mb-8"
                            >
                                <div className="w-[104px] h-[104px] rounded-[0.5rem] card-pearl flex flex-col items-center justify-center gap-1">
                                    <span className="font-heading text-3xl font-bold text-navy leading-none">
                                        {step.id}
                                    </span>
                                    <div className="text-steel">
                                        {step.icon}
                                    </div>
                                </div>
                            </motion.div>

                            <h3 className="text-xl font-bold mb-3 z-10 relative text-navy">{step.title}</h3>
                            <span className="text-xs font-bold text-amber-ink bg-amber/10 px-4 py-1.5 rounded-[0.5rem] mb-4">{step.time}</span>
                            <p className="text-steel max-w-xs z-10 relative leading-loose text-sm">{step.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
