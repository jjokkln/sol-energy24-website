/**
 * Ein Zustellversuch, ohne Netz und Umgebung (Tests: `tests/postausgang.test.ts`).
 *
 * Jeder Empfänger bekommt eine eigene Mail. So fällt auf, wenn genau einer sie
 * nicht annimmt, und beim nächsten Versuch bekommen die anderen sie nicht doppelt.
 */
import type { Eintrag } from './speicher';

const MINUTE = 60_000;
/** So lange hat der erste Versand Zeit, bevor das Nachsenden die Anfrage anfasst. */
export const SCHONFRIST_MS = 2 * MINUTE;
/** Ab diesem Alter meldet `/api/status` eine Störung. */
export const WARNUNG_AB_MS = 15 * MINUTE;

/** Die erste Stunde alle 5 Minuten, danach stündlich. Aufgegeben wird nie. */
export function pause(versuche: number): number {
    return versuche < 12 ? 5 * MINUTE : 60 * MINUTE;
}

export type Werkzeuge = {
    /** Aktuelle Empfängerliste, leer ohne eingerichteten Versand. */
    empfaenger: string[];
    sende: (eintrag: Eintrag, an: string) => Promise<boolean>;
    bestaetige: (eintrag: Eintrag) => Promise<unknown>;
    ablegen: (eintrag: Eintrag) => Promise<void>;
    entfernen: (id: string) => Promise<void>;
    jetzt?: () => number;
};

/** Liefert, ob mindestens ein Empfänger die Anfrage in diesem Versuch bekommen hat. */
export async function zustellen(eintrag: Eintrag, w: Werkzeuge): Promise<{ angekommen: boolean; offen: string[] }> {
    const ziele = eintrag.offen.length ? eintrag.offen : w.empfaenger;
    const erfolg = await Promise.all(ziele.map((an) => w.sende(eintrag, an).catch(() => false)));
    const offen = ziele.filter((_, i) => !erfolg[i]);
    const angekommen = erfolg.some(Boolean);

    if (angekommen && offen.length === 0) {
        await w.entfernen(eintrag.id);
    } else {
        const versuche = eintrag.versuche + 1;
        await w.ablegen({
            ...eintrag,
            offen,
            versuche,
            bestaetigen: eintrag.bestaetigen && !angekommen,
            naechster: (w.jetzt?.() ?? Date.now()) + pause(versuche),
        });
    }
    // Erst wenn die Anfrage wirklich angekommen ist, und nur einmal.
    if (angekommen && eintrag.bestaetigen) await w.bestaetige(eintrag);
    return { angekommen, offen };
}
