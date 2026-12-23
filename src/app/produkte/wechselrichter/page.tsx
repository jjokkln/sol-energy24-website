import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContentSection } from '@/components/homepage/ContentSection';
import { TechSpecsTable } from '@/components/shared/TechSpecsTable';
import { ProductHero } from '@/components/shared/ProductHero';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Hybrid-Wechselrichter | GoodWe | Sol-Energy24',
    description: 'Hybrid-Wechselrichter von GoodWe im All-in-One-System: Ertrag und Verbrauch per App im Blick.',
};

const wechselrichterMilestones = [
    { id: 1, name: "Mehrere MPP-Tracker", status: "complete" as const, position: { top: "70%", left: "5%" } },
    { id: 2, name: "Notstrom", status: "complete" as const, position: { top: "15%", left: "20%" } },
    { id: 3, name: "App-Monitoring", status: "in-progress" as const, position: { top: "45%", left: "55%" } },
    { id: 4, name: "Hoher Wirkungsgrad", status: "pending" as const, position: { top: "10%", right: "10%" } },
];

export default function InverterPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-20">
                <ProductHero
                    breadcrumbLabel="Wechselrichter"
                    brandLabel="GoodWe"
                    title="Hybrid-Wechselrichter"
                    highlightWord="Hybrid"
                    description="Das Gehirn deiner Anlage. Wechselrichter von GoodWe für guten Ertrag und intelligentes Energiemanagement."
                    milestones={wechselrichterMilestones}
                    mapImageSrc="/new/wechselrichter.jpg"
                    mapImageAlt="Weißer Geräteturm aus gestapelten Modulen"
                />

                <ContentSection
                    title="Schattenmanagement"
                    description="Auch bei Teilverschattung holt der GoodWe Wechselrichter mit mehreren MPP-Trackern viel aus deinen Modulen heraus."
                    imageSrc="/new/solar-black.jpg"
                    imageAlt="Solarmodule auf einem Dach, Nahaufnahme"
                />

                <ContentSection
                    title="Alles im Blick per App"
                    description="Mit der App des Herstellers hast du deine Energieproduktion und den Verbrauch jederzeit auf dem Smartphone im Blick."
                    imageSrc="/new/geraet-holzwand.jpg"
                    imageAlt="Graues Gerät mit Display und Ladekabeln an einer Holzwand"
                    reversed
                    contain
                />

                {/* CTA */}
                <section className="section-navy py-10 md:py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 md:mb-4">
                            Optimaler Wechselrichter für deine Anlage?
                        </h2>
                        <p className="text-white/80 mb-5 md:mb-6 font-medium text-sm md:text-base">Wir beraten dich, welcher Wechselrichter zu deinem Dach passt.</p>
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
