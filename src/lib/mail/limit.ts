import 'server-only';

/**
 * Bremse je Empfänger der Bestätigungsmail.
 *
 * Die Bestätigung geht an eine Adresse, die jeder ins Formular schreiben kann.
 * `src/lib/schutz.ts` bremst je Anschluss, nicht je Empfänger. Hier zählt der
 * Arbeitsspeicher; ein Neustart setzt zurück. Mehr als `MAX_JE_ADRESSE`
 * Anfragen derselben Adresse in 24 Stunden bekommen keine Bestätigung mehr
 * (die Benachrichtigung an Sol-Energy24 geht weiter).
 */
export const MAX_JE_ADRESSE = 2;
const FENSTER_MS = 24 * 60 * 60 * 1000;
/** Obergrenze der gemerkten Adressen, damit der Speicher nicht unbegrenzt wächst. */
const MAX_EINTRAEGE = 500;

const gesehen = new Map<string, number[]>();

export async function bestaetigungErlaubt(email: string): Promise<boolean> {
    const jetzt = Date.now();
    const schluessel = email.trim().toLowerCase();

    for (const [adresse, zeiten] of gesehen) {
        const frisch = zeiten.filter((t) => jetzt - t < FENSTER_MS);
        if (frisch.length === 0) gesehen.delete(adresse);
        else gesehen.set(adresse, frisch);
    }
    if (gesehen.size >= MAX_EINTRAEGE && !gesehen.has(schluessel)) {
        // Voll: lieber keine Bestätigung als ein unbegrenzter Speicher.
        return false;
    }

    const zeiten = gesehen.get(schluessel) ?? [];
    zeiten.push(jetzt);
    gesehen.set(schluessel, zeiten);
    return zeiten.length <= MAX_JE_ADRESSE;
}
