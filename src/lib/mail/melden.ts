import 'server-only';
import { after } from 'next/server';
import type { EingangsUrteil } from '@/lib/eingangs-falle';
import { gueltigeEmail, kurzeId, type LeadDaten } from './inhalt';
import { bestaetigungErlaubt } from './limit';
import { mailAbsender, mailEinstellung } from './umgebung';
import { anfrageBenachrichtigen, anfrageBestaetigen, logGrund, resendVersender, type MeldeAuftrag } from './versand';
import { SMTP_ZEITLIMIT_MS, smtpVersender } from './smtp';
import { meistertaskAnlegen } from '../meistertask/aufgabe';
import { meistertaskEinstellung } from '../meistertask/umgebung';

/** Auf welchem Weg die Anfrage angekommen ist und ob das hochgeladene Angebot dabei war. */
export type Zustellung = { weg: 'mail' | 'meistertask'; datei: boolean };

/**
 * Die Verdrahtung für die Routen `/api/submit` und `/api/bestpreis`: Umgebung
 * lesen, Versender wählen (Google-Postfach per SMTP, sonst Resend), die Bestätigung nur bei bestandener Prüfung
 * (Fallen unauffällig und die Adresse nicht schon zweimal am Tag dran gewesen).
 *
 * Es gibt keine Datenbank. Eine Anfrage kommt auf zwei
 * Wegen an, die gleichzeitig laufen: als Mail an Sol-Energy24 und,
 * wenn eingerichtet, als Aufgabe in MeisterTask (`src/lib/meistertask/`). Sie
 * gilt als zugestellt, wenn **einer** der beiden klappt. Die Funktion wartet darauf
 * und liefert den Weg, sonst `false`. Nur dann zeigt die Route dem Besucher die
 * Danke-Seite. Die Bestätigung an den Absender läuft nach der Antwort
 * (`after`). Wirft nie.
 */
export async function meldeAnfrage(p: {
    lead: LeadDaten;
    id: string;
    pruefung: EingangsUrteil;
    anhang?: { dateiname: string; inhalt: string } | null;
    dateiGespeichert?: boolean;
}): Promise<Zustellung | false> {
    try {
        const einstellung = mailEinstellung();
        const auftrag: MeldeAuftrag = {
            lead: p.lead,
            id: p.id,
            einstellung,
            versender: !einstellung
                ? null
                : einstellung.smtp
                  ? smtpVersender({ smtp: einstellung.smtp, von: einstellung.von })
                  : resendVersender(einstellung),
            ...(einstellung?.smtp ? { zeitlimitMs: SMTP_ZEITLIMIT_MS } : {}),
            absender: mailAbsender(),
            anhang: p.anhang,
            dateiGespeichert: p.dateiGespeichert,
            bestaetigungErlaubt: async () => {
                if (p.pruefung.art !== 'ok') {
                    console.warn(`[mail] ${kurzeId(p.id)}: Eingang auffällig (${p.pruefung.art === 'verdacht' ? p.pruefung.grund : p.pruefung.art})`);
                    return false;
                }
                const email = gueltigeEmail(p.lead.email);
                return email ? bestaetigungErlaubt(email) : false;
            },
        };

        // Mail und Aufgabe gleichzeitig: Der Besucher wartet nur so lange wie auf
        // den langsameren der beiden. Beide werfen nie.
        const meistertask = meistertaskEinstellung();
        const [ergebnis, aufgabe] = await Promise.all([
            anfrageBenachrichtigen(auftrag),
            meistertask
                ? meistertaskAnlegen({ einstellung: meistertask, lead: p.lead, id: p.id, anhang: p.anhang })
                : null,
        ]);

        if (ergebnis.benachrichtigt || aufgabe?.angelegt) {
            // Ohne eingerichtete Mail tut die Bestätigung nichts.
            after(() => anfrageBestaetigen(auftrag));
            return ergebnis.benachrichtigt
                ? { weg: 'mail', datei: !!p.anhang }
                : { weg: 'meistertask', datei: !!aufgabe?.anhang };
        }

        return false;
    } catch (fehler) {
        console.error(`[mail] Meldung der Anfrage abgebrochen: ${logGrund(fehler)}`);
        return false;
    }
}
