/**
 * Zwei unsichtbare Fallen vor dem Mailversand der Anfrage-Formulare. Bewusst ohne 'use client'
 * und ohne `server-only`: Die Formulare im Browser nutzen die Feldnamen, die
 * Routen im Server die Prüfung.
 *
 *   Honigfalle  Ein Feld, das für Menschen unsichtbar und leer bleibt. Ist es
 *               ausgefüllt, war es fast sicher ein Programm: Die Anfrage geht mit
 *               dem Vermerk „Spamverdacht“ raus, ohne Bestätigung an den Absender.
 *   Zeitfalle   Zeitpunkt, zu dem das Formular im Browser bereit war. Wer
 *               schneller absendet, hat es nicht ausgefüllt.
 *
 * Wichtig: Ein Treffer der Zeitfalle ist nur ein Verdacht. Die Anfrage wird
 * trotzdem gespeichert und beim Kunden gemeldet (ein verlorener Interessent
 * wiegt schwerer als eine Spam-Zeile mehr, und ein Client mit altem
 * Skript-Stand schickt den Zeitstempel noch gar nicht mit). Verdacht heißt nur:
 * keine Bestätigungsmail an die angegebene Adresse. Denn der Missbrauchsweg ist
 * die Bestätigung an fremde Adressen im Namen von Sol-Energy24.
 *
 * Die Bremse je Anschluss steht in `src/lib/schutz.ts`.
 */

/** Feldname der Honigfalle. Kein Name, den Passwortmanager oder Autofill kennen. */
export const HONIGFALLE_FELD = 'zusatzinfo_hp';

/** Feldname der Zeitfalle: Zeitpunkt (ms seit 1970), zu dem das Formular bereit war. */
export const ZEITFALLE_FELD = 'bereit_seit';

/** Schneller schickt kein Mensch vier Felder ab. */
export const MINDESTDAUER_MS = 3000;

export type EingangsUrteil =
    | { art: 'ok' }
    /** Fast sicher ein Programm: als Spamverdacht markieren, nicht bestätigen. */
    | { art: 'bot'; grund: string }
    /** Auffällig, aber vielleicht ein Mensch: speichern und melden, nicht bestätigen. */
    | { art: 'verdacht'; grund: string };

export function eingangsUrteil(
    honig: unknown,
    bereitSeit: unknown,
    jetzt: number = Date.now(),
): EingangsUrteil {
    if (typeof honig === 'string' && honig.trim() !== '') {
        return { art: 'bot', grund: 'Honigfalle' };
    }
    const seit = typeof bereitSeit === 'string' ? Number(bereitSeit) : bereitSeit;
    if (typeof seit !== 'number' || !Number.isFinite(seit) || seit <= 0) {
        return { art: 'verdacht', grund: 'Zeitfalle ohne Zeitstempel' };
    }
    if (jetzt - seit < MINDESTDAUER_MS) return { art: 'verdacht', grund: 'Zeitfalle zu schnell' };
    return { art: 'ok' };
}
