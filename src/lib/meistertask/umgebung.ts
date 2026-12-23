import 'server-only';
import type { MeistertaskEinstellung } from './aufgabe';

/*
 * MeisterTask aus der Umgebung. Ohne `MEISTERTASK_TOKEN` und
 * `MEISTERTASK_SECTION_ID` wird keine Aufgabe angelegt, die Mail läuft wie bisher.
 *
 *   MEISTERTASK_TOKEN       persönliches Zugangstoken aus dem Konto von Sol-Energy24
 *                           (MindMeister-API-Seite, „Personal access tokens“, Recht `meistertask`)
 *   MEISTERTASK_SECTION_ID  Kennung der Spalte „Neue Anfragen“ (nur Ziffern)
 *   MEISTERTASK_LABELS      optional, Label je Strecke:
 *                           `energie-check:111,gewerbe:222,bestpreis:333`
 *
 * ⚠️ MeisterLabs GmbH ist Auftragsverarbeiter. Die Datenschutzerklärung nennt
 * MeisterTask genau dann, wenn `meistertaskEingerichtet()` `true` liefert (sie
 * wird beim Bauen ausgewertet): Nach dem Setzen der Variablen neu
 * bauen, damit Seite und Versand denselben Stand haben.
 */

export function meistertaskEinstellung(): MeistertaskEinstellung | null {
    const token = process.env.MEISTERTASK_TOKEN?.trim();
    const spalte = process.env.MEISTERTASK_SECTION_ID?.trim();
    // Die Spalte steht im Pfad der Anfrage: nur Ziffern, sonst gar nicht.
    if (!token || /\s/.test(token) || !spalte || !/^\d+$/.test(spalte)) return null;

    const labels: Record<string, number> = {};
    for (const paar of (process.env.MEISTERTASK_LABELS ?? '').split(',')) {
        const [typ, kennung] = paar.split(':').map((teil) => teil.trim());
        if (typ && /^\d+$/.test(kennung ?? '')) labels[typ] = Number(kennung);
    }
    return { token, spalte, labels };
}

export function meistertaskEingerichtet(): boolean {
    return meistertaskEinstellung() !== null;
}
