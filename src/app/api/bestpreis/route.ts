import { NextResponse } from 'next/server';

import { eingangsUrteil, HONIGFALLE_FELD, ZEITFALLE_FELD } from '@/lib/eingangs-falle';
import { meldeAnfrage } from '@/lib/mail/melden';
import { schutz } from '@/lib/schutz';

/**
 * Bestpreis-Nebenpfad: bestehendes Angebot hochladen und vergleichen lassen.
 *
 * Ohne Datenbank und ohne Storage: Die Datei hängt an der
 * Mail an Sol-Energy24 (Resend, Base64) und wird nirgends gespeichert. Hängt sie
 * nicht an, steht das in der Mail; die Anfrage selbst geht trotzdem raus.
 */
// 4 MB Datei plus Formularfelder; der Webserver muss 5 MB durchlassen (README).
const MAX_BYTES = 4 * 1024 * 1024;
const ERLAUBTE_TYPEN = ['application/pdf', 'image/jpeg', 'image/png', 'image/heic', 'image/webp'];

export async function POST(request: Request) {
    const abgewiesen = await schutz(request, MAX_BYTES + 64 * 1024);
    if (abgewiesen) return abgewiesen;

    try {
        const formular = await request.formData();

        const pruefung = eingangsUrteil(formular.get(HONIGFALLE_FELD), formular.get(ZEITFALLE_FELD));
        if (pruefung.art === 'bot') {
            // Dem Programm Erfolg vortäuschen, damit es nichts lernt. Nichts senden.
            console.warn(`[bestpreis] Eingang verworfen: ${pruefung.grund}`);
            return NextResponse.json({ success: true, dateiGespeichert: false });
        }

        const name = String(formular.get('name') ?? '').trim();
        const email = String(formular.get('email') ?? '').trim();
        const telefon = String(formular.get('telefon') ?? '').trim();

        if (!name || !email || !telefon) {
            return NextResponse.json({ success: false, message: 'Pflichtfelder fehlen' }, { status: 400 });
        }
        if (name.length > 120 || email.length > 254 || telefon.length > 60) {
            return NextResponse.json({ success: false, message: 'Angaben zu lang' }, { status: 400 });
        }

        // Datei ist optional.
        let anhang: { dateiname: string; inhalt: string } | null = null;
        let hinweis: string | null = null;

        const datei = formular.get('angebot');
        if (datei instanceof File && datei.size > 0) {
            if (datei.size > MAX_BYTES) {
                return NextResponse.json({ success: false, message: 'Datei zu groß' }, { status: 413 });
            }
            if (!ERLAUBTE_TYPEN.includes(datei.type)) {
                return NextResponse.json({ success: false, message: 'Dateityp nicht erlaubt' }, { status: 415 });
            }

            const endung = datei.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
            const dateiname = `angebot-${name.replace(/[^a-zA-Z0-9äöüÄÖÜß]+/g, '-').slice(0, 40) || 'anfrage'}.${endung}`;
            try {
                anhang = { dateiname, inhalt: Buffer.from(await datei.arrayBuffer()).toString('base64') };
            } catch (fehler) {
                console.error('[bestpreis] Datei nicht gelesen:', fehler instanceof Error ? fehler.message : fehler);
                hinweis = `Datei "${datei.name}" konnte nicht gelesen werden`;
            }
        }

        const leadDaten = {
            typ: 'bestpreis',
            name,
            email,
            telefon,
            angebot_datei: anhang ? anhang.dateiname : null,
            upload_hinweis: hinweis,
        };

        const zugestellt = await meldeAnfrage({
            lead: leadDaten,
            id: crypto.randomUUID(),
            pruefung,
            anhang,
            dateiGespeichert: !!anhang,
        });
        if (!zugestellt) {
            return NextResponse.json({ success: false, message: 'Zustellung fehlgeschlagen' }, { status: 502 });
        }

        return NextResponse.json({ success: true, dateiGespeichert: !!anhang && zugestellt.datei });
    } catch (fehler) {
        console.error('[bestpreis] Unerwarteter Fehler:', fehler);
        return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
    }
}
