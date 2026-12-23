import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContentSection } from '@/components/homepage/ContentSection';
import { TechSpecsTable } from '@/components/shared/TechSpecsTable';
import { ProductHero } from '@/components/shared/ProductHero';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Intelligente Stromspeicher | GoodWe | Sol-Energy24',
    description: 'GoodWe Stromspeicher als All-in-One-System: Solarstrom speichern und nachts nutzen, Größe passend zu deinem Verbrauch.',
};

const speicherMilestones = [
    { id: 1, name: "LFP-Technologie", status: "complete" as const, position: { top: "70%", left: "5%" } },
    { id: 2, name: "Modular erweiterbar", status: "complete" as const, position: { top: "15%", left: "20%" } },
    { id: 3, name: "Notstromfähig", status: "in-progress" as const, position: { top: "45%", left: "55%" } },
    { id: 4, name: "Langlebig", status: "pending" as const, position: { top: "10%", right: "10%" } },
];

export default function StoragePage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-20">
                <ProductHero
                    breadcrumbLabel="Stromspeicher"
                    brandLabel="GoodWe"
                    title="Intelligente Stromspeicher"
                    highlightWord="Intelligente"
                    description="Nutze deinen Solarstrom auch nachts. Speicher von GoodWe als All-in-One-System – sicher, langlebig und passend zu deinem Verbrauch."
                    milestones={speicherMilestones}
                    mapImageSrc="/speicher_sketch.jpeg"
                    mapImageAlt="Skizze eines Stromspeichers"
                />

                <ContentSection
                    title="Modular & Erweiterbar"
                    description="Wir legen den Speicher passend zu deinem Verbrauch aus. Welche Größe zu deinem Haus passt, klären wir in der Beratung."
                    imageSrc="/freiheit_geniessen.jpg"
                    imageAlt="Wohnhaus mit Solarmodulen auf dem Dach in der Abenddämmerung"
                />

                <ContentSection
                    title="Notstromfähig"
                    description="Bleib auch bei Netzausfall versorgt. Ob und wie das bei deiner Anlage geht, besprechen wir mit dir vorab."
                    imageSrc="/new/goodwe-stromspeicher.png"
                    imageAlt="GoodWe Stromspeicher"
                    reversed
                    contain
                />



                {/* CTA */}
                <section className="section-navy py-10 md:py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 md:mb-4">
                            Interesse an einem GoodWe Stromspeicher?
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
