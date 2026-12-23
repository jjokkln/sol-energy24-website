// components/ui/hero-section-5.tsx
"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { einblenden } from '@/lib/motion/presets';
import { cn } from "@/lib/utils";

// Define the type for a single milestone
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

// Define the props for the AnimatedRoadmap component
interface AnimatedRoadmapProps extends React.HTMLAttributes<HTMLDivElement> {
  milestones: Milestone[];
  mapImageSrc: string;
  /** Was auf dem Bild zu sehen ist, auf Deutsch. */
  mapImageAlt: string;
}

// Status icon for mobile feature cards
const StatusIcon = ({ status }: { status: Milestone["status"] }) => {
  const colors = {
    complete: "bg-green-500",
    "in-progress": "bg-blue-500 animate-pulse",
    pending: "bg-gray-300",
  };
  return (
    <div className="relative flex h-5 w-5 items-center justify-center flex-shrink-0">
      <div className={cn("h-2.5 w-2.5 rounded-full", colors[status])} />
      <div className="absolute h-full w-full rounded-full bg-primary/10" />
    </div>
  );
};

// Sub-component for a single milestone marker (DESKTOP only)
const MilestoneMarker = ({ milestone }: { milestone: Milestone }) => {
  const statusClasses = {
    complete: "bg-green-500 border-green-700",
    "in-progress": "bg-blue-500 border-blue-700 animate-pulse",
    pending: "bg-muted border-border",
  };

  return (
    <motion.div
      {...einblenden(milestone.id)}
      className="absolute flex items-center gap-4"
      style={milestone.position}
    >
      <div className="relative flex h-8 w-8 items-center justify-center">
        <div
          className={cn(
            "absolute h-3 w-3 rounded-full border-2",
            statusClasses[milestone.status]
          )}
        />
        <div className="absolute h-full w-full rounded-full bg-primary/10" />
      </div>
      <div className="rounded-full border bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-sm">
        {milestone.name}
      </div>
    </motion.div>
  );
};

// Mobile feature grid component
const MobileFeatureGrid = ({ milestones }: { milestones: Milestone[] }) => (
  <motion.div
    {...einblenden()}
    className="grid grid-cols-2 gap-3 px-4 md:hidden"
  >
    {milestones.map((milestone) => (
      <div
        key={milestone.id}
        className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-white px-3.5 py-3 shadow-sm"
      >
        <StatusIcon status={milestone.status} />
        <span className="text-sm font-medium text-gray-900 leading-tight">
          {milestone.name}
        </span>
      </div>
    ))}
  </motion.div>
);

// Main AnimatedRoadmap component
const AnimatedRoadmap = React.forwardRef<HTMLDivElement, AnimatedRoadmapProps>(
  ({ className, milestones, mapImageSrc, mapImageAlt, ...props }, ref) => {
    const targetRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
      target: targetRef,
      offset: ["start end", "end start"],
    });

    // Animate the path drawing based on scroll progress
    const pathLength = useTransform(scrollYProgress, [0.15, 0.7], [0, 1]);

    return (
      <div
        ref={targetRef}
        className={cn("relative w-full max-w-4xl mx-auto", className)}
        {...props}
      >
        {/* === MOBILE LAYOUT === */}
        <div className="md:hidden flex flex-col items-center gap-6 py-8">
          {/* Product image - compact on mobile */}
          <motion.div
            {...einblenden()}
            className="w-full max-w-[280px] aspect-square relative"
          >
            <img
              src={mapImageSrc}
              alt={mapImageAlt}
              className="h-full w-full object-contain rounded-2xl"
            />
          </motion.div>

          {/* Feature grid below image */}
          <MobileFeatureGrid milestones={milestones} />
        </div>

        {/* === DESKTOP LAYOUT (unchanged) === */}
        <div className="hidden md:block py-24">
          {/* Background map image */}
          <motion.div
            {...einblenden()}
            className="absolute inset-0 top-10"
          >
            <img
              src={mapImageSrc}
              alt={mapImageAlt}
              className="h-full w-full object-contain"
            />
          </motion.div>

          {/* SVG path for animation */}
          <div className="relative h-[400px]">
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 800 400"
              preserveAspectRatio="none"
              className="absolute top-0 left-0"
            >
              <motion.path
                d="M 50 350 Q 200 50 400 200 T 750 100"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="3"
                strokeDasharray="10 5"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            </svg>

            {/* Render each milestone */}
            {milestones.map((milestone) => (
              <MilestoneMarker key={milestone.id} milestone={milestone} />
            ))}
          </div>
        </div>
      </div>
    );
  }
);

AnimatedRoadmap.displayName = "AnimatedRoadmap";

export { AnimatedRoadmap };
