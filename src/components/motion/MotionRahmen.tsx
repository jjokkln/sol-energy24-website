"use client";

import { MotionConfig } from "framer-motion";
import { DAUER, EASE } from "@/lib/motion/tokens";

// Einmal im Root-Layout. Zwei Aufgaben:
// 1. reducedMotion="user" — respektiert die Systemeinstellung für ALLE
//    motion-Elemente, auch für die, die keine Presets benutzen.
// 2. Standard-Übergang aus den Tokens — ein motion-Element ohne eigene
//    transition bewegt sich trotzdem im Takt der Seite.
export function MotionRahmen({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: DAUER.mittel, ease: EASE.auftritt }}
    >
      {children}
    </MotionConfig>
  );
}
