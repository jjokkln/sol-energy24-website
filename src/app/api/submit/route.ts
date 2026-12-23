import { NextResponse } from 'next/server';
import { z } from 'zod';

import { eingangsUrteil, HONIGFALLE_FELD, ZEITFALLE_FELD } from '@/lib/eingangs-falle';
import { meldeAnfrage } from '@/lib/mail/melden';
import { schutz } from '@/lib/schutz';

// Das Formular schickt eine Konfiguration von wenigen KB.
const MAX_BYTES = 32 * 1024;

/**
 * `typ` unterscheidet die Strecken: 'energie-check' (Hauptpfad),
 * 'gewerbe' (Kurzformular) und 'bestpreis' (eigene Route mit Upload).
 */
const leadSchema = z.object({
    typ: z.string().max(40).optional(),
    firstName: z.string().max(120).optional(),
    lastName: z.string().max(120).optional(),
    email: z.string().max(254).optional(),
    phone: z.string().max(60).optional(),
    // Die beiden Fallen (src/lib/eingangs-falle.ts). Werden vor dem Versand abgetrennt.
    [HONIGFALLE_FELD]: z.string().max(200).optional(),
    [ZEITFALLE_FELD]: z.union([z.number(), z.string().max(20)]).optional(),
}).passthrough(); // Erlaubt alle Configuration-Felder, prüft aber auf gültiges Objekt.

export async function POST(request: Request) {
    const abgewiesen = await schutz(request, MAX_BYTES);
    if (abgewiesen) return abgewiesen;

    try {
        const rawData = await request.json();

        // Validate payload structure
        const parsed = leadSchema.safeParse(rawData);
        if (!parsed.success) {
            console.warn('Invalid lead payload structure:', parsed.error);
            return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
        }
        
        // Die Fallen gehören nicht in die Mail.
        const {
            [HONIGFALLE_FELD]: honig,
            [ZEITFALLE_FELD]: bereitSeit,
            ...data
        } = parsed.data;

        const pruefung = eingangsUrteil(honig, bereitSeit);
        if (pruefung.art === 'bot') {
            // Dem Programm Erfolg vortäuschen, damit es nichts lernt. Nichts senden.
            console.warn(`[submit] Eingang verworfen: ${pruefung.grund}`);
            return NextResponse.json({ success: true, message: 'Data received' });
        }

        // Keine Datenbank: Die Mail an Sol-Energy24 ist der einzige Weg, auf dem
        // die Anfrage ankommt. Ein stiller Fehlschlag hieße: Der Besucher sieht
        // die Danke-Seite, im Betrieb kommt nichts an. Lieber ein sichtbarer
        // Fehler mit Telefonnummer als ein verlorener Interessent.
        const zugestellt = await meldeAnfrage({ lead: data, id: crypto.randomUUID(), pruefung });
        if (!zugestellt) {
            return NextResponse.json({ success: false, message: 'Zustellung fehlgeschlagen' }, { status: 502 });
        }

        return NextResponse.json({ success: true, message: 'Data received' });
    } catch (error) {
        console.error('Error in submit API route:', error);
        return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
    }
}
