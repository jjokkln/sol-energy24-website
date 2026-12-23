import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContentSection } from '@/components/homepage/ContentSection';
import { TechSpecsTable } from '@/components/shared/TechSpecsTable';
import { ProductHero } from '@/components/shared/ProductHero';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Smarte Wallbox & Ladestation | Sol-Energy24',
    description: 'Wallbox für dein E-Auto – 11 kW oder 22 kW, Überschussladen mit PV-Anlage, RFID/App-Steuerung. Installation aus einer Hand.',
};

const wallboxMilestones = [
    { id: 1, name: "Überschussladen", status: "complete" as const, position: { top: "70%", left: "5%" } },
    { id: 2, name: "App-Steuerung", status: "complete" as const, position: { top: "15%", left: "20%" } },
    { id: 3, name: "RFID-Zugang", status: "in-progress" as const, position: { top: "45%", left: "55%" } },
    { id: 4, name: "Bis 22 kW", status: "pending" as const, position: { top: "10%", right: "10%" } },
];

export default function WallboxPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-20">
                <ProductHero
                    breadcrumbLabel="Wallbox"
                    title="Smarte Wallboxen"
                    highlightWord="Smarte"
                    description="Tankstelle im eigenen Haus. Lade dein E-Auto mit 100% sauberem Sonnenstrom – intelligent und kostengünstig."
                    milestones={wallboxMilestones}
                    mapImageSrc="/wallbox_sketch.jpeg"
                    mapImageAlt="Skizze einer Wallbox"
                />

                <ContentSection
                    title="Überschussladen"
                    description="Unsere Wallboxen kommunizieren mit deiner PV-Anlage. Lade automatisch nur dann, wenn kostenloser Sonnenstrom verfügbar ist."
                    imageSrc="/charger_dark.jpg"
                    imageAlt="Zwei Wallboxen mit Ladekabel vor dunklem Hintergrund"
                />

                <ContentSection
                    title="Schnell & Sicher"
                    description="Lade bis zu 10x schneller als an der Haushaltssteckdose. Mit integrierten Sicherheitsfeatures für sorgenfreies Laden."
                    imageSrc="/charger_outdoor.jpg"
                    imageAlt="Wallbox mit Ladekabel an einer Backsteinwand"
                    reversed
                />

                {/* VAT Disclaimer */}
                <section className="py-8 md:py-12 bg-sky-50">
                    <div className="container mx-auto px-4 max-w-4xl text-center">
                        <div className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-sky-100">
                            <h3 className="text-lg md:text-xl font-bold text-black mb-3 md:mb-4">Wichtiger Hinweis zur Mehrwertsteuer (MwSt.)</h3>
                            <p className="text-sm md:text-base text-black mb-3 md:mb-4 font-medium">
                                Bitte beachte die unterschiedlichen steuerlichen Regelungen:
                            </p>
                            <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-8 text-left">
                                <div className="flex-1 bg-sky-50 p-3.5 md:p-4 rounded-xl border border-sky-100">
                                    <span className="block font-bold text-sky-900 mb-1.5 md:mb-2 text-sm md:text-base">☀️ Photovoltaik & Speicher</span>
                                    <span className="text-xl md:text-2xl font-bold text-sky-700">0% MwSt.</span>
                                    <p className="text-xs md:text-sm text-black mt-1.5 md:mt-2 font-medium">Dank Nullsteuersatz nach § 12 Abs. 3 UStG für private PV-Anlagen.</p>
                                </div>
                                <div className="flex-1 bg-gray-50 p-3.5 md:p-4 rounded-xl border border-gray-200">
                                    <span className="block font-bold text-black mb-1.5 md:mb-2 text-sm md:text-base">🚗 Wallboxen & Zubehör</span>
                                    <span className="text-xl md:text-2xl font-bold text-black">19% MwSt.</span>
                                    <p className="text-xs md:text-sm text-black mt-1.5 md:mt-2 font-medium">Wallboxen fallen nicht unter den Nullsteuersatz und werden regulär besteuert.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-12 md:py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center text-black">Wallbox Features</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 max-w-5xl mx-auto items-start">
                            <TechSpecsTable
                                title="Ladedaten"
                                specs={[
                                    { label: "Ladeleistung", value: "11 kW / 22 kW" },
                                    { label: "Phasen", value: "3-phasig" },
                                    { label: "Stecker", value: "Typ 2 (Festes Kabel 5m/7m)" },
                                    { label: "Authentifizierung", value: "RFID / App / Plug&Charge" },
                                    { label: "Kommunikation", value: "WLAN / Ethernet / 4G" }
                                ]}
                            />
                            <TechSpecsTable
                                title="Allgemeine Daten"
                                specs={[
                                    { label: "Schutzart", value: "IP54 / IP65" },
                                    { label: "Betriebstemperatur", value: "-30°C bis +50°C" },
                                    { label: "Montage", value: "Wand oder Standfuß" },
                                    { label: "Statusanzeige", value: "LED Ring / Display" },
                                    { label: "MID-Zähler", value: "Optional integriert" }
                                ]}
                            />
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section-navy py-10 md:py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 md:mb-4">
                            Wallbox zur Solaranlage dazu?
                        </h2>
                        <p className="text-white/80 mb-5 md:mb-6 font-medium text-sm md:text-base">Wir installieren deine Wallbox mit – aus einer Hand.</p>
                        <Link
                            href="/konfigurator"
                            className="inline-flex items-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] font-bold px-6 md:px-8 py-3.5 md:py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] transition-all hover:scale-[1.02] text-sm md:text-base"
                        >
                            In 2 Minuten zu deinem Preis
                            <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
