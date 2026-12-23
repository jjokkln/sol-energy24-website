import { NextResponse } from 'next/server';
import { anschluss, FENSTER_MS, neueBremse } from './ip-bremse';

const erlaubt = neueBremse();
let gewarnt = false;

/**
 * Gemeinsamer Riegel vor den öffentlichen API-Routen: Größe und Menge je
 * Anschluss. Gibt eine fertige Antwort zurück, wenn abgewiesen wird, sonst `null`.
 * Dazu kommen Honigfeld und Zeitfalle in `eingangs-falle.ts`.
 *
 * Die Adresse kommt aus X-Forwarded-For. Der Webserver davor muss den Header
 * setzen (README, Abschnitt nginx), und der Node-Port darf nicht von außen
 * erreichbar sein.
 */
export async function schutz(request: Request, maxBytes?: number): Promise<NextResponse | null> {
    if (maxBytes !== undefined) {
        const laenge = Number(request.headers.get('content-length') ?? NaN);
        if (!Number.isFinite(laenge)) {
            return NextResponse.json({ success: false, message: 'Länge fehlt' }, { status: 411 });
        }
        if (laenge > maxBytes) {
            return NextResponse.json({ success: false, message: 'Anfrage zu groß' }, { status: 413 });
        }
    }

    const adresse = anschluss(request.headers.get('x-forwarded-for'));
    if (!adresse && !gewarnt) {
        gewarnt = true;
        console.warn('[schutz] Keine Besucheradresse: Der Webserver setzt X-Forwarded-For nicht. Alle Anfragen teilen sich einen Zähler.');
    }
    if (!erlaubt(adresse)) {
        console.warn('[schutz] Zu viele Anfragen:', new URL(request.url).pathname);
        return NextResponse.json(
            { success: false, message: 'Zu viele Anfragen. Bitte später erneut versuchen oder anrufen.' },
            { status: 429, headers: { 'Retry-After': String(FENSTER_MS / 1000) } },
        );
    }
    return null;
}
