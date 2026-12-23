import 'server-only';
import { createHash } from 'node:crypto';
import { after } from 'next/server';
import type { EingangsUrteil } from '@/lib/eingangs-falle';
import { ablegen, anfragenOrdner, beschreibbar, entfernen, wartende, type Eintrag } from '@/lib/postausgang/speicher';
import { SCHONFRIST_MS, WARNUNG_AB_MS, zustellen, type Werkzeuge } from '@/lib/postausgang/zustellung';
import { gueltigeEmail, kurzeId, type LeadDaten } from './inhalt';
import { bestaetigungErlaubt } from './limit';
import { mailAbsender, mailEinstellung } from './umgebung';
import { anfrageBenachrichtigen, anfrageBestaetigen, logGrund, resendVersender, type MailEinstellung, type MeldeAuftrag } from './versand';
import { SMTP_ZEITLIMIT_MS, smtpVersender } from './smtp';
import { meistertaskAnlegen } from '../meistertask/aufgabe';
import { meistertaskEinstellung } from '../meistertask/umgebung';

/** Auf welchem Weg die Anfrage angenommen wurde und ob das hochgeladene Angebot dabei war. */
export type Zustellung = { weg: 'gespeichert' | 'mail' | 'meistertask'; datei: boolean };

/*
 * Damit keine Anfrage verloren geht:
 *
 *  1. Sie wird zuerst auf dem Server abgelegt (`postausgang/speicher.ts`). Erst
 *     dann sieht der Besucher die Danke-Seite, der Versand läuft danach.
 *  2. Sie bleibt liegen, bis jeder Empfänger sie hat. `nachsenden()` läuft alle
 *     paar Minuten und nach jedem Neustart (`src/instrumentation.ts`).
 *  3. Hängt etwas, meldet `/api/status` eine Störung.
 *
 * Lässt sich nichts ablegen (Ordner fehlt, Platte voll), wartet der Besucher auf
 * den Versand und sieht bei Misserfolg einen Fehler mit Telefonnummer.
 */

function auftrag(eintrag: Eintrag, einstellung: MailEinstellung | null, marke = ''): MeldeAuftrag {
    const basis = !einstellung
        ? null
        : einstellung.smtp
          ? smtpVersender({ smtp: einstellung.smtp, von: einstellung.von })
          : resendVersender(einstellung);
    return {
        lead: eintrag.lead,
        id: eintrag.id,
        eingang: new Date(eintrag.eingang),
        einstellung,
        versender: basis && ((nachricht, idempotenz) =>
            basis(
                eintrag.verdacht && marke ? { ...nachricht, subject: `[Spamverdacht] ${nachricht.subject}` } : nachricht,
                idempotenz + marke,
            )),
        ...(einstellung?.smtp ? { zeitlimitMs: SMTP_ZEITLIMIT_MS } : {}),
        absender: mailAbsender(),
        anhang: eintrag.anhang,
        dateiGespeichert: !!eintrag.anhang,
        bestaetigungErlaubt: async () => {
            const email = gueltigeEmail(eintrag.lead.email);
            return email ? bestaetigungErlaubt(email) : false;
        },
    };
}

function werkzeuge(ordner: string | null): Werkzeuge {
    const einstellung = mailEinstellung();
    return {
        empfaenger: einstellung?.an ?? [],
        sende: async (eintrag, an) => {
            // Eigene Kennung je Empfänger, sonst hält der Anbieter die zweite Mail für eine Dublette.
            const marke = `-${createHash('sha256').update(an).digest('hex').slice(0, 8)}`;
            const e = einstellung && { ...einstellung, an: [an] };
            return (await anfrageBenachrichtigen(auftrag(eintrag, e, marke))).benachrichtigt;
        },
        bestaetige: (eintrag) => anfrageBestaetigen(auftrag(eintrag, einstellung)),
        ablegen: async (eintrag) => {
            if (ordner) await ablegen(ordner, eintrag);
        },
        entfernen: async (id) => {
            if (ordner) await entfernen(ordner, id);
        },
    };
}

async function versuche(eintrag: Eintrag, ordner: string | null) {
    try {
        const r = await zustellen(eintrag, werkzeuge(ordner));
        if (r.offen.length || !r.angekommen) {
            console.error(`[postausgang] ${kurzeId(eintrag.id)}: nicht vollständig zugestellt (Versuch ${eintrag.versuche + 1}), ${ordner ? 'wird nachgesendet' : 'NICHT gespeichert'}`);
        }
        return r;
    } catch (fehler) {
        console.error(`[postausgang] ${kurzeId(eintrag.id)}: ${logGrund(fehler)}`);
        return { angekommen: false, offen: eintrag.offen };
    }
}

/** Nimmt eine Anfrage an. `false` heißt: weder gespeichert noch zugestellt. Wirft nie. */
export async function meldeAnfrage(p: {
    lead: LeadDaten;
    id: string;
    pruefung: EingangsUrteil;
    anhang?: { dateiname: string; inhalt: string } | null;
    dateiGespeichert?: boolean;
}): Promise<Zustellung | false> {
    const jetzt = Date.now();
    const eintrag: Eintrag = {
        id: p.id,
        eingang: jetzt,
        lead: p.lead,
        anhang: p.anhang ?? null,
        verdacht: p.pruefung.art === 'bot' ? p.pruefung.grund : null,
        // Auffällige Eingänge bekommen keine Bestätigung: Die Adresse könnte einem Fremden gehören.
        bestaetigen: p.pruefung.art === 'ok' && !!gueltigeEmail(p.lead.email),
        offen: [],
        versuche: 0,
        naechster: jetzt + SCHONFRIST_MS,
    };

    let ordner = anfragenOrdner();
    if (!ordner) console.error('[postausgang] ANFRAGEN_ORDNER fehlt oder ist kein absoluter Pfad. Anfragen werden nicht zwischengespeichert.');
    try {
        if (ordner) await ablegen(ordner, eintrag);
    } catch (fehler) {
        console.error(`[postausgang] ${kurzeId(p.id)}: Ablegen fehlgeschlagen: ${logGrund(fehler)}`);
        ordner = null;
    }

    const meistertask = meistertaskEinstellung();
    const aufgabe = () =>
        meistertask ? meistertaskAnlegen({ einstellung: meistertask, lead: p.lead, id: p.id, anhang: p.anhang }).catch(() => null) : Promise.resolve(null);

    if (ordner) {
        const sicher = ordner;
        after(() => Promise.all([versuche(eintrag, sicher), aufgabe()]));
        return { weg: 'gespeichert', datei: !!p.anhang };
    }

    const [mail, karte] = await Promise.all([versuche(eintrag, null), aufgabe()]);
    if (mail.angekommen) return { weg: 'mail', datei: !!p.anhang };
    return karte?.angelegt ? { weg: 'meistertask', datei: !!karte.anhang } : false;
}

let laeuft = false;

/** Sendet fällige Anfragen nach. Wirft nie. */
export async function nachsenden(): Promise<void> {
    const ordner = anfragenOrdner();
    if (!ordner || laeuft) return;
    laeuft = true;
    try {
        const { eintraege, unlesbar } = await wartende(ordner);
        if (unlesbar) console.error(`[postausgang] ${unlesbar} unlesbare Datei(en) in ANFRAGEN_ORDNER, bitte ansehen.`);
        for (const eintrag of eintraege) {
            if (eintrag.naechster > Date.now()) continue;
            const r = await versuche(eintrag, ordner);
            if (r.angekommen) console.info(`[postausgang] ${kurzeId(eintrag.id)}: nachgesendet`);
        }
    } catch (fehler) {
        console.error(`[postausgang] Nachsenden abgebrochen: ${logGrund(fehler)}`);
    } finally {
        laeuft = false;
    }
}

/** Für `/api/status`: was gerade nicht stimmt, ohne Kundendaten. Leer heißt: alles in Ordnung. */
export async function stoerungen(): Promise<string[]> {
    const gruende: string[] = [];
    if (!mailEinstellung()) gruende.push('mailversand-nicht-eingerichtet');
    const ordner = anfragenOrdner();
    if (!ordner || !(await beschreibbar(ordner))) return [...gruende, 'zwischenspeicher-nicht-nutzbar'];
    try {
        const { eintraege, unlesbar } = await wartende(ordner);
        if (eintraege.some((e) => Date.now() - e.eingang > WARNUNG_AB_MS)) gruende.push('anfrage-wartet');
        if (unlesbar) gruende.push('datei-unlesbar');
    } catch {
        gruende.push('zwischenspeicher-nicht-nutzbar');
    }
    return gruende;
}
