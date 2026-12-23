/**
 * Mengenbremse je Anschluss für die öffentlichen Formulare.
 *
 * Zählt im Arbeitsspeicher. Das reicht, weil die Seite als EIN Node-Prozess
 * läuft; bei mehreren Prozessen zählt jeder für sich. Ein Neustart setzt zurück.
 * Reine Funktionen ohne Next, damit `tests/ip-bremse.test.ts` sie prüfen kann.
 */
export const FENSTER_MS = 10 * 60 * 1000;
export const MAX_JE_ANSCHLUSS = 5;
/** Greift, wenn die Adresse unbekannt ist (Proxy ohne X-Forwarded-For): Dann teilen sich alle einen Zähler. */
export const MAX_OHNE_ADRESSE = 60;
const MAX_EINTRAEGE = 10_000;

/** Eigene Netze: Zwischenstationen des Hosters, nie der Anschluss eines Besuchers. */
const INTERN = /^(?:::ffff:)?(?:127\.|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.|169\.254\.)|^::1$|^f[cd][0-9a-f]{2}:|^fe80:/i;

/**
 * Adresse des Besuchers: von hinten der erste öffentliche Eintrag in
 * X-Forwarded-For. Interne Zwischenstationen des Hosters werden übersprungen;
 * alles links davon kann der Besucher selbst geschrieben haben.
 */
export function anschluss(xForwardedFor: string | null): string | null {
    const letzte = xForwardedFor?.split(',').map((a) => a.trim()).filter((a) => a && !INTERN.test(a)).pop();
    if (!letzte) return null;
    // IPv6: Ein Anschluss hat ein ganzes /64-Netz, einzelne Adressen lassen sich beliebig wechseln.
    if (letzte.includes(':') && !letzte.startsWith('::ffff:')) {
        const [vorn, hinten = ''] = letzte.toLowerCase().split('::');
        const a = vorn ? vorn.split(':') : [];
        const b = hinten ? hinten.split(':') : [];
        const alle = letzte.includes('::') ? [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b] : a;
        return alle.slice(0, 4).map((t) => t.replace(/^0+(?=.)/, '')).join(':');
    }
    return letzte;
}

export function neueBremse() {
    const gesehen = new Map<string, number[]>();
    return function erlaubt(adresse: string | null, jetzt: number = Date.now()): boolean {
        const schluessel = adresse ?? 'unbekannt';
        const grenze = adresse ? MAX_JE_ANSCHLUSS : MAX_OHNE_ADRESSE;
        const zeiten = (gesehen.get(schluessel) ?? []).filter((t) => jetzt - t < FENSTER_MS);
        if (zeiten.length >= grenze) return false;
        if (gesehen.size >= MAX_EINTRAEGE && !gesehen.has(schluessel)) {
            for (const [k, z] of gesehen) if (z.every((t) => jetzt - t >= FENSTER_MS)) gesehen.delete(k);
            // Immer noch voll: den ältesten Eintrag aufgeben, statt echte Besucher auszusperren.
            if (gesehen.size >= MAX_EINTRAEGE) gesehen.delete(gesehen.keys().next().value!);
        }
        zeiten.push(jetzt);
        gesehen.set(schluessel, zeiten);
        return true;
    };
}
