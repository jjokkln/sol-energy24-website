"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RUECKMELDUNG, aufklappen, einblenden } from '@/lib/motion/presets';
import { ChevronDown } from 'lucide-react';

export type FAQItem = {
    id: string;
    question: string;
    answer: string;
};

const DEFAULT_FAQS: FAQItem[] = [
    { id: "1", question: "Wie lange dauert die Installation?", answer: "Die Montage auf deinem Dach dauert in der Regel 1-3 Tage. Der gesamte Prozess von der Beratung bis zur fertigen Anlage beträgt ca. 4-7 Wochen, je nach Auslastung und Netzbetreiber." },
    { id: "2", question: "Lohnt sich ein Speicher?", answer: "Definitiv. Mit einem Speicher kannst du deinen Eigenverbrauch von ca. 30% auf bis zu 80% steigern und machst dich so fast vollständig unabhängig von steigenden Strompreisen. Du kaufst mit dem Speicher keine Technik auf Verdacht, sondern Sicherheit: Du planst mit deinem eigenen Strom statt mit dem Strompreis von morgen." },
    { id: "3", question: "Welche Förderungen gibt es?", answer: "Seit dem 01.01.2023 gilt 0% Mehrwertsteuer auf private PV-Anlagen – du sparst also die gesamte MwSt. Zusätzlich kannst du den KfW-Kredit 270 für günstige Finanzierung nutzen. Je nach Bundesland und Kommune gibt es weitere Förderprogramme. Wir beraten dich individuell." },
    { id: "4", question: "Was passiert, wenn die Sonne nicht scheint?", answer: "Deine Anlage produziert auch bei Bewölkung Strom, wenngleich weniger. Nachts versorgt dich dein Batteriespeicher mit der tagsüber gespeicherten Energie. Den Rest bezieht dein Haushalt automatisch aus dem Netz." },
    { id: "5", question: "Übernehmt ihr die Netzanmeldung beim Netzbetreiber?", answer: "Ja! Wir übernehmen die komplette Netzanmeldung bei deinem lokalen Netzbetreiber. Du musst dich um nichts kümmern – wir erledigen den gesamten Papierkram für dich." },
    { id: "6", question: "In welchem Einzugsgebiet arbeitet ihr?", answer: "Unser Standort ist Dormagen (NRW). Wir bedienen die gesamte Region Rheinland: Dormagen, Neuss, Düsseldorf, Köln, Krefeld, Mönchengladbach, Leverkusen und Umgebung." },
    { id: "7", question: "Was passiert nach der Montage?", answer: "Nach der Installation erhältst du eine persönliche Einweisung: Wir richten die Monitoring-App ein, erklären dir die Anlage und geben Tipps zur optimalen Nutzung. Bei Fragen sind wir auch danach jederzeit für dich da." },
    { id: "8", question: "Brauche ich eine Baugenehmigung?", answer: "Für Aufdach-Anlagen auf Wohngebäuden ist in NRW in der Regel keine Baugenehmigung erforderlich. Bei denkmalgeschützten Gebäuden oder besonderen Auflagen klären wir das im Vorfeld für dich." },
    { id: "9", question: "Wie lange hält eine Solaranlage?", answer: "Moderne Solarmodule haben eine erwartete Lebensdauer von 30+ Jahren. Du erhältst eine Leistungsgarantie von 25 Jahren – nach 25 Jahren liefern die Module noch mindestens 80% der ursprünglichen Leistung." },
    { id: "10", question: "Muss ich die 0% MwSt. beantragen?", answer: "Nein, die 0% Mehrwertsteuer gilt automatisch seit dem 01.01.2023 für PV-Anlagen auf und in der Nähe von Wohngebäuden (§12 Abs. 3 UStG). Du zahlst einfach den Nettopreis – ohne Antrag oder Bürokratie. Für Gewerbeprojekte und Wallboxen gelten 19%." }
];

type Props = {
    faqItems?: FAQItem[];
};

export function FAQSection({ faqItems }: Props) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const faqs = (faqItems && faqItems.length > 0) ? faqItems : DEFAULT_FAQS;

    return (
        <section className="section-pearl py-24 md:py-32 overflow-hidden">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    {...einblenden()}
                    className="text-center mb-16 md:mb-24"
                >
                    <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-6">Häufig gestellte <span className="heading-akzent">Fragen</span></h2>
                    <p className="text-steel text-lg md:text-xl">Alles was du wissen musst, kurz und bündig erklärt.</p>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            {...einblenden(index)}
                            key={faq.id}
                            className={`card-base rounded-[0.5rem] overflow-hidden transition-all ${openIndex === index ? 'border-l-[3px] border-l-amber' : ''}`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none"
                            >
                                <span className="font-semibold text-lg text-navy">
                                    {faq.question}
                                </span>
                                <motion.div
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={RUECKMELDUNG}
                                    className={openIndex === index ? 'text-amber-ink' : 'text-steel'}
                                >
                                    <ChevronDown className="w-6 h-6" />
                                </motion.div>
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        {...aufklappen}
                                    >
                                        <div className="px-6 pb-6 text-steel leading-relaxed border-t border-[rgba(15,40,80,0.08)]">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
