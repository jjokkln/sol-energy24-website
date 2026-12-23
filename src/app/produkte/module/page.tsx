import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContentSection } from '@/components/homepage/ContentSection';
import { TechSpecsTable } from '@/components/shared/TechSpecsTable';
import { ProductHero } from '@/components/shared/ProductHero';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Hochleistungs-Solarmodule | AIKO | Sol-Energy24',
    description: 'Glas-Glas-Solarmodule von AIKO mit 480 W im All-Black-Design, montiert von Sol-Energy24 aus Dormagen.',
};

const moduleMilestones = [
    { id: 1, name: "23,6% Wirkungsgrad", status: "complete" as const, position: { top: "70%", left: "5%" } },
    { id: 2, name: "Full Black Design", status: "complete" as const, position: { top: "15%", left: "20%" } },
    { id: 3, name: "25 Jahre Garantie", status: "in-progress" as const, position: { top: "45%", left: "55%" } },
    { id: 4, name: "Schattenoptimierung", status: "pending" as const, position: { top: "10%", right: "10%" } },
];

export default function ModulesPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-20">
                <ProductHero
                    breadcrumbLabel="Solarmodule"
                    brandLabel="AIKO"
                    title="Hochleistungs-Solarmodule"
                    highlightWord="Hochleistungs"
                    description="Maximale Effizienz, auch bei schwachem Licht. Unsere AIKO Glas-Glas Module setzen neue Maßstäbe in Qualität und Lebensdauer."
                    milestones={moduleMilestones}
                    mapImageSrc="/new/AIKO-FULL-BLACK.jpg"
                    mapImageAlt="Schwarzes Solarmodul"
                />

                <ContentSection
                    title="Glas-Glas Technologie"
                    description="Doppeltes Glas bedeutet doppelten Schutz. Unsere AIKO Module sind extrem widerstandsfähig gegen Umwelteinflüsse und bieten eine Lebensdauer von über 30 Jahren."
                    imageSrc="/panel_green.jpg"
                    imageAlt="Glas-Glas Module"
                />

                <ContentSection
                    title="Premium Full Black Design"
                    description="Ästhetik trifft auf maximale Leistung. Unsere tiefschwarzen Full Black Module fügen sich dank komplett rahmenloser und silberfreier Optik elegant in jedes Dach ein und sorgen für ein modernes, hochwertiges Erscheinungsbild."
                    imageSrc="/new/full_black.png"
                    imageAlt="Premium Full Black Solarmodule auf einem Hausdach"
                    reversed
                />



                {/* CTA */}
                <section className="section-navy py-10 md:py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 md:mb-4">
                            Interesse an unseren Solarmodulen?
                        </h2>
                        <p className="text-white/80 mb-5 md:mb-6 font-medium text-sm md:text-base">Lass dich jetzt unverbindlich beraten.</p>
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
