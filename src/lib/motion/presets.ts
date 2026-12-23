// Fertige Bewegungen aus den Tokens — zum Aufspreizen auf ein motion-Element.
//
//   <motion.div {...einblenden(i)}>   beim Hereinscrollen, einmal
//   <motion.h1  {...auftritt(1)}>     sofort beim Laden (über dem Falz)
//
// Es gibt bewusst nur eine Richtung: von unten. Einflüge von
// der Seite und Skalieren aus dem Nichts gibt es nicht — beides
// war der Grund, warum die Seite vorher nicht wie aus einem Guss wirkte.
//
// Reduzierte Bewegung: <MotionRahmen> (reducedMotion="user") nimmt den
// Versatz weg; der Riegel in globals.css setzt über `data-motion` die
// Deckkraft sofort auf 1. Ohne das Attribut bliebe ein Absatz unsichtbar,
// bis er ins Bild scrollt — für jemanden, der Bewegung abgeschaltet hat,
// ist das kein ruhigeres Erlebnis, sondern ein fehlendes.

import { ANSICHT, DAUER, EASE, STAFFEL, VERSATZ, VERSATZ_KLEIN, staffel } from "./tokens";

const versteckt = { opacity: 0, y: VERSATZ };
const sichtbar = { opacity: 1, y: 0 };

function uebergang(schritt: number, dauer: number = DAUER.mittel) {
  return { duration: dauer, ease: EASE.auftritt, delay: staffel(schritt) };
}

/** Beim Hereinscrollen, einmal. `schritt` = Index in einer Liste. */
export function einblenden(schritt = 0) {
  return {
    "data-motion": "",
    initial: versteckt,
    whileInView: sichtbar,
    viewport: ANSICHT,
    transition: uebergang(schritt),
  };
}

/** Sofort beim Laden — nur für das, was ohne Scrollen sichtbar ist. */
export function auftritt(schritt = 0) {
  return {
    "data-motion": "",
    initial: versteckt,
    animate: sichtbar,
    transition: uebergang(schritt),
  };
}

/** Großer Bereich (Hero-Bild, Szenenwechsel): nur Deckkraft, lange Dauer. */
export function szene(schritt = 0) {
  return {
    "data-motion": "",
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: uebergang(schritt, DAUER.lang),
  };
}

/** Eltern/Kind-Staffelung: Eltern bekommt {...gruppe}, jedes Kind {...glied}. */
export const gruppe = {
  initial: "hidden",
  whileInView: "visible",
  viewport: ANSICHT,
  variants: {
    hidden: {},
    visible: { transition: { staggerChildren: STAFFEL } },
  },
};
export const glied = {
  "data-motion": "",
  variants: {
    hidden: versteckt,
    visible: { ...sichtbar, transition: { duration: DAUER.mittel, ease: EASE.auftritt } },
  },
};

/** Rückmeldung (Menü, Akkordeon, Chat-Fenster). */
export const RUECKMELDUNG = { duration: DAUER.kurz, ease: EASE.wechsel } as const;


/** Menü/Dropdown: klappt aus seiner Leiste, geht denselben Weg zurück.
 *  Für Elemente in <AnimatePresence> — deshalb mit exit. */
export const menue = {
  initial: { opacity: 0, y: -VERSATZ_KLEIN },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -VERSATZ_KLEIN },
  transition: RUECKMELDUNG,
};

/** Eintrag in einem Menü: nur Deckkraft, gestaffelt, im Rückmeldungs-Takt. */
export function menuePunkt(schritt = 0) {
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { ...RUECKMELDUNG, delay: staffel(schritt) / 2 },
  };
}

/** Akkordeon/Aufklappen in <AnimatePresence>: Höhe und Deckkraft, symmetrisch. */
export const aufklappen = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: RUECKMELDUNG,
};
