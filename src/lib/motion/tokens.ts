// Motion-Tokens — die einzige Stelle, an der Bewegung Zahlen hat.
//
// Wer hier einen Wert ändert, ändert die ganze Seite.
//
// ⚠️ Dieselben Werte stehen als CSS-Variablen in src/app/globals.css
// (Block „Motion-Tokens"). Das ist Absicht — CSS-Übergänge können kein
// TypeScript lesen. `npm run check:motion` vergleicht beide Stellen und
// wird rot, sobald sie auseinanderlaufen.
//
// Bewusst ohne 'use client': Server- und Client-Komponenten importieren
// dieselbe Datei.

/** Dauern in Sekunden (Framer Motion rechnet in Sekunden, CSS in ms). */
export const DAUER = {
  /** Rückmeldung: Hover, Tap, Menü, Aufklappen */
  kurz: 0.2,
  /** Auftritt: ein Element kommt ins Bild */
  mittel: 0.5,
  /** Szenenwechsel: großer Bereich, Hero-Bild */
  lang: 0.8,
} as const;

/** Kurven als cubic-bezier-Punkte. */
export const EASE = {
  /** Kommt schnell an und läuft weich aus — für alles, was erscheint */
  auftritt: [0.22, 1, 0.36, 1],
  /** Symmetrisch — für Dinge, die hin und zurück gehen (Menü, Akkordeon) */
  wechsel: [0.65, 0, 0.35, 1],
} as const;

/** Versatz in Pixeln, aus dem ein Element von unten ankommt. */
export const VERSATZ = 24;

/** Kleiner Versatz für Rückmeldung: Menü klappt aus seiner Leiste. */
export const VERSATZ_KLEIN = 8;

/** Abstand zwischen zwei Listenelementen beim Staffeln, in Sekunden. */
export const STAFFEL = 0.08;

/** Ab diesem Index kommt alles gleichzeitig — eine lange Liste wird nicht immer träger. */
export const STAFFEL_MAX = 5;

/** Wann ein Element beim Scrollen als „angekommen" gilt. */
export const ANSICHT = { once: true, amount: 0.2 } as const;

/** Verzögerung für das n-te Element einer Liste. */
export function staffel(schritt = 0): number {
  return Math.min(Math.max(schritt, 0), STAFFEL_MAX) * STAFFEL;
}
