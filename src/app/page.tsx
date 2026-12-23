import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/homepage/Hero';
import { ProcessSteps } from '@/components/homepage/ProcessSteps';
import { TrustBar } from '@/components/homepage/TrustBar';
import { ProductShowcase } from '@/components/homepage/ProductShowcase';
import { FAQSection } from '@/components/homepage/FAQSection';

import { LandingPageConfigurator } from '@/components/homepage/LandingPageConfigurator';
import { OffersSection } from '@/components/homepage/OffersSection';
import { FullWidthImageSection } from '@/components/homepage/FullWidthImageSection';
import { ROICalculator } from '@/components/homepage/ROICalculator';
import { WhyCheaper } from '@/components/homepage/WhyCheaper';
import { DreiGewerke } from '@/components/homepage/DreiGewerke';
import { AngebotZuletzt } from '@/components/homepage/AngebotZuletzt';
import { StickyMobileCta } from '@/components/homepage/StickyMobileCta';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main id="inhalt" className="flex-grow">
        <Hero />

        <TrustBar />

        <FullWidthImageSection
          title="Wir machen dein Zuhause effizient"
          description="Sol-Energy24 steht für Qualität, Schnelligkeit und Zuverlässigkeit. Wir bieten dir maßgeschneiderte Solarlösungen, die perfekt auf deine Bedürfnisse abgestimmt sind."
          imageSrc="/field.webp"
        />

        <ProductShowcase />

        <DreiGewerke />

        <ROICalculator />

        <section id="leistungen">
          <FullWidthImageSection
            title="Für deine Freiheit"
            description="Mach dich unabhängig von steigenden Strompreisen. Unsere Solaranlagen sind effizient, ästhetisch und zukunftssicher."
            imageSrc="/zu_hause.jpeg"
          />
        </section>

        <WhyCheaper />

        <ProcessSteps />

        <OffersSection />

        <AngebotZuletzt />

        <FAQSection />

        <LandingPageConfigurator />

        <FullWidthImageSection
          title="Gewerbelösungen"
          description="Senke deine Betriebskosten nachhaltig. Wir realisieren Großprojekte für Lagerhallen, Produktionsstätten und Bürogebäude."
          imageSrc="/gewerbe.jpg"
          buttonText="Mehr erfahren"
          buttonHref="/gewerbe"
        />
      </main>

      <Footer />
      <StickyMobileCta />
    </div>
  );
}
