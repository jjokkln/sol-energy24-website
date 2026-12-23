"use client";

import { AnimatedRoadmap } from "@/components/ui/hero-section-5";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Milestone {
  id: number;
  name: string;
  status: "complete" | "in-progress" | "pending";
  position: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
  };
}

interface ProductHeroProps {
  breadcrumbLabel: string;
  brandLabel?: string;
  title: string;
  highlightWord?: string;
  description: string;
  milestones: Milestone[];
  mapImageSrc: string;
  mapImageAlt: string;
}

export function ProductHero({
  breadcrumbLabel,
  brandLabel,
  title,
  highlightWord,
  description,
  milestones,
  mapImageSrc,
  mapImageAlt,
}: ProductHeroProps) {
  // If highlightWord is provided, split the title around it
  const renderTitle = () => {
    if (!highlightWord) {
      return <>{title}</>;
    }
    const parts = title.split(highlightWord);
    if (parts.length < 2) {
      return <>{title}</>;
    }
    return (
      <>
        {parts[0]}
        <span className="text-amber-titel">{highlightWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className="w-full section-pearl">
      {/* Container for the Hero Content */}
      <div className="container mx-auto flex flex-col items-center px-4 py-10 md:py-20 text-center">
        <div className="mb-4 md:mb-6">
          <Breadcrumb
            items={[
              { label: "Produkte", href: "/#produkte" },
              { label: breadcrumbLabel },
            ]}
          />
        </div>
        {brandLabel && (
          <span className="eyebrow mb-2 inline-block">
            {brandLabel}
          </span>
        )}
        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-navy">
          {renderTitle()}
        </h1>
        <p className="mt-4 md:mt-6 max-w-2xl text-base md:text-lg lg:text-xl text-steel">
          {description}
        </p>
        <div className="mt-6 md:mt-8 flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto">
          <Link href="/konfigurator" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-br from-amber to-amber-dark text-[#1a2332] font-bold px-6 md:px-8 py-3.5 md:py-4 rounded-[0.5rem] shadow-[0_4px_16px_rgba(232,160,32,0.30)] transition-all hover:scale-[1.02] text-sm md:text-base">
              In 2 Minuten zu deinem Preis
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </Link>
          <Link href="/#produkte" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-navy/20 hover:border-navy/40 text-navy font-bold px-6 md:px-8 py-3.5 md:py-4 rounded-[0.5rem] transition-all hover:scale-[1.02] text-sm md:text-base">
              Alle Produkte ansehen
            </Link>
        </div>
      </div>

      {/* Animated Roadmap Component */}
      <AnimatedRoadmap
        milestones={milestones}
        mapImageSrc={mapImageSrc}
        mapImageAlt={mapImageAlt}
      />
    </div>
  );
}
