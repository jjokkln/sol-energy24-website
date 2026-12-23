/**
 * Versand der Anfrage-Mails über die HTTP-API von Resend, ohne zusätzliche
 * Abhängigkeit. Reine Funktionen mit austauschbarem Transport (`Versender`),
 * damit die Tests nichts verschicken.
 * SMTP ist der bevorzugte Weg (`smtp.ts`), Resend der zweite.
 */
import {
    benachrichtigung,
    bestaetigung,
    gueltigeEmail,
    kurzeId,
    type Absender,
    type LeadDaten,
    type MailNachricht,
    type Versender,
} from './inhalt';
import type { SmtpZugang } from './smtp';

export type MailEinstellung = {
    /** Postfach des Kunden. Gesetzt: Versand per SMTP, Resend bleibt ungenutzt. */
    smtp?: SmtpZugang;
    /** Domain-gescopter Schlüssel aus dem Resend-Team des Kunden (leer bei SMTP). */
    schluessel: string;
    /** Absender auf der verifizierten Domain, z. B. „Sol-Energy24 <anfrage@mail.beispiel.de>“. */
    von: string;
    /** Empfänger der Benachrichtigung. */
    an: string[];
    /** Antworten auf die Bestätigung gehen hierher. */
    antwortAn: string;
};

/** Zeitlimit je Mail. Danach gilt die Mail als fehlgeschlagen. */
export const MAIL_ZEITLIMIT_MS = 8000;

/** Fehlertext fürs Log: ohne E-Mail-Adressen, kurz. */
export function logGrund(fehler: unknown): string {
    const roh = fehler instanceof Error ? fehler.message : String(fehler);
    return roh.replace(/[^\s<>"']+@[^\s<>"']+/g, '[Adresse]').replace(/\s+/g, ' ').slice(0, 160);
}

export function resendVersender(
    e: Pick<MailEinstellung, 'schluessel' | 'von'>,
    abruf: typeof fetch = fetch,
    zeitlimitMs: number = MAIL_ZEITLIMIT_MS,
): Versender {
    return async (nachricht: MailNachricht, idempotenz: string) => {
        const antwort = await abruf('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${e.schluessel}`,
                'Content-Type': 'application/json',
                // Wird dieselbe Mail zweimal angestoßen, verschickt Resend sie nur einmal.
                'Idempotency-Key': idempotenz,
            },
            body: JSON.stringify({
                from: e.von,
                to: nachricht.to,
                subject: nachricht.subject,
                text: nachricht.text,
                html: nachricht.html,
                ...(nachricht.replyTo ? { reply_to: nachricht.replyTo } : {}),
                ...(nachricht.anhaenge?.length
                    ? { attachments: nachricht.anhaenge.map((a) => ({ filename: a.dateiname, content: a.inhalt })) }
                    : {}),
            }),
            signal: AbortSignal.timeout(zeitlimitMs),
        });
        const daten = (await antwort.json().catch(() => null)) as { id?: string; name?: string; message?: string } | null;
        if (!antwort.ok) {
            throw new Error(`Resend ${antwort.status} ${daten?.name ?? ''}: ${daten?.message ?? 'ohne Antwort'}`.trim());
        }
        return daten?.id ?? null;
    };
}

function mitZeitlimit<T>(arbeit: Promise<T>, ms: number): Promise<T> {
    let uhr: ReturnType<typeof setTimeout> | undefined;
    const frist = new Promise<never>((_, abbruch) => {
        uhr = setTimeout(() => abbruch(new Error(`Zeitlimit von ${ms} ms überschritten`)), ms);
    });
    return Promise.race([arbeit, frist]).finally(() => clearTimeout(uhr));
}

export type MeldeAuftrag = {
    lead: LeadDaten;
    /** Kennung des Vorgangs. */
    id: string;
    eingang?: Date;
    /** `null`: Mail nicht eingerichtet. Dann geht nichts raus und der Grund steht im Log. */
    einstellung: MailEinstellung | null;
    versender: Versender | null;
    absender: Absender;
    /**
     * Darf die angegebene Adresse eine Bestätigung bekommen? Wird nur gefragt,
     * wenn eine gültige Adresse da ist. Antwortet sie mit `false` oder wirft,
     * geht keine Bestätigung raus, die Benachrichtigung aber schon.
     */
    bestaetigungErlaubt: () => Promise<boolean>;
    /** Angebot zum Anhängen (Bestpreis), Base64. */
    anhang?: { dateiname: string; inhalt: string } | null;
    dateiGespeichert?: boolean;
    zeitlimitMs?: number;
    log?: Pick<Console, 'warn' | 'error' | 'info'>;
};

export type MeldeErgebnis = {
    eingerichtet: boolean;
    benachrichtigt: boolean;
    bestaetigt: boolean;
};

/**
 * Schritt 1: Benachrichtigung an den Kunden. Ohne Datenbank
 * ist diese Mail der einzige Weg, auf dem eine Anfrage ankommt.
 * Der Aufrufer wartet deshalb darauf und meldet dem Besucher, wenn sie nicht
 * rausging. Wirft nie, das Ergebnis steht in `benachrichtigt`.
 */
export async function anfrageBenachrichtigen(auftrag: MeldeAuftrag): Promise<MeldeErgebnis> {
    const log = auftrag.log ?? console;
    const vorgang = kurzeId(auftrag.id);
    const frist = auftrag.zeitlimitMs ?? MAIL_ZEITLIMIT_MS;
    const ergebnis: MeldeErgebnis = { eingerichtet: false, benachrichtigt: false, bestaetigt: false };

    const { einstellung, versender } = auftrag;
    if (!einstellung || !versender) {
        log.warn(`[mail] ${vorgang}: Mail nicht eingerichtet (SMTP_PASSWORT oder RESEND_API_KEY + MAIL_ABSENDER fehlt). Die Anfrage ist NICHT zugestellt.`);
        return ergebnis;
    }
    ergebnis.eingerichtet = true;

    try {
        const inhalt = benachrichtigung(auftrag.lead, {
            id: auftrag.id,
            eingang: auftrag.eingang ?? new Date(),
            angehaengt: auftrag.anhang?.dateiname,
        });
        const kennung = await mitZeitlimit(
            versender(
                { ...inhalt, to: einstellung.an, ...(auftrag.anhang ? { anhaenge: [auftrag.anhang] } : {}) },
                `anfrage-${auftrag.id}`,
            ),
            frist,
        );
        ergebnis.benachrichtigt = true;
        log.info(`[mail] ${vorgang}: Benachrichtigung raus${kennung ? ` (${kennung})` : ''}`);
    } catch (fehler) {
        log.error(`[mail] ${vorgang}: Benachrichtigung fehlgeschlagen: ${logGrund(fehler)}`);
    }
    return ergebnis;
}

/**
 * Schritt 2: Bestätigung an den Absender. Darf nach der Antwort an den
 * Besucher laufen (`after`). Wirft nie: ein Fehler wird zu einer Logzeile ohne
 * personenbezogene Daten. Die beiden Mails gehen nacheinander raus, weil Resend
 * je Team nur zwei Anfragen pro Sekunde annimmt.
 */
export async function anfrageBestaetigen(auftrag: MeldeAuftrag): Promise<boolean> {
    const log = auftrag.log ?? console;
    const vorgang = kurzeId(auftrag.id);
    const frist = auftrag.zeitlimitMs ?? MAIL_ZEITLIMIT_MS;
    const { einstellung, versender } = auftrag;
    if (!einstellung || !versender) return false;

    const adresse = gueltigeEmail(auftrag.lead.email);
    if (!adresse) return false;

    let erlaubt = false;
    try {
        erlaubt = await auftrag.bestaetigungErlaubt();
    } catch (fehler) {
        log.error(`[mail] ${vorgang}: Prüfung vor der Bestätigung fehlgeschlagen, keine Bestätigung: ${logGrund(fehler)}`);
    }
    if (!erlaubt) {
        log.warn(`[mail] ${vorgang}: keine Bestätigung an den Absender (Prüfung nicht bestanden)`);
        return false;
    }

    try {
        const inhalt = bestaetigung(auftrag.lead, {
            id: auftrag.id,
            absender: auftrag.absender,
            dateiGespeichert: auftrag.dateiGespeichert,
            antwortAn: einstellung.antwortAn,
        });
        const kennung = await mitZeitlimit(
            versender({ ...inhalt, to: [adresse] }, `bestaetigung-${auftrag.id}`),
            frist,
        );
        log.info(`[mail] ${vorgang}: Bestätigung raus${kennung ? ` (${kennung})` : ''}`);
        return true;
    } catch (fehler) {
        log.error(`[mail] ${vorgang}: Bestätigung fehlgeschlagen: ${logGrund(fehler)}`);
        return false;
    }
}

/** Beide Schritte nacheinander (Tests und Skripte). */
export async function anfrageMelden(auftrag: MeldeAuftrag): Promise<MeldeErgebnis> {
    const ergebnis = await anfrageBenachrichtigen(auftrag);
    if (ergebnis.eingerichtet) ergebnis.bestaetigt = await anfrageBestaetigen(auftrag);
    return ergebnis;
}
