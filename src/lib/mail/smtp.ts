/**
 * Versand über das Google-Workspace-Postfach des Kunden (SMTP, App-Passwort).
 * Seit 2026-12-22 der bevorzugte Weg: kein weiterer Dienstleister, der Absender
 * ist die eigene Adresse. Inhalt und Ablauf stehen in `inhalt.ts` und `versand.ts`.
 *
 * Google zeigt das App-Passwort in Vierergruppen; Leerzeichen gehören nicht dazu.
 */
import nodemailer from 'nodemailer';
import type { MailNachricht, Versender } from './inhalt';

export type SmtpZugang = { host: string; port: number; benutzer: string; passwort: string };

/**
 * Zugang aus der Umgebung: mit `SMTP_HOST` und `SMTP_BENUTZER` ein beliebiges
 * Postfach (`SMTP_PORT`, sonst 465), ohne beide das `standard`-Postfach. Nur
 * eins von beiden gesetzt oder ein unlesbarer Port: `null`, statt still über
 * das falsche Postfach zu senden.
 */
export function smtpZugang(
    env: Record<string, string | undefined>,
    standard: Omit<SmtpZugang, 'passwort'>,
): { zugang: SmtpZugang; eigenes: boolean } | null {
    const roh = env.SMTP_PASSWORT?.trim();
    if (!roh) return null;
    const host = env.SMTP_HOST?.trim();
    const benutzer = env.SMTP_BENUTZER?.trim();
    // Google zeigt das App-Passwort mit Leerzeichen, bei anderen Postfächern gehören sie dazu.
    if (!host && !benutzer) return { zugang: { ...standard, passwort: roh.replace(/\s+/g, '') }, eigenes: false };
    const port = Number(env.SMTP_PORT?.trim() || 465);
    if (!host || !benutzer || !/^[^\s@<>]+@[^\s@<>]+$/.test(benutzer) || !Number.isInteger(port) || port < 1 || port > 65535) return null;
    return { zugang: { host, port, benutzer, passwort: roh }, eigenes: true };
}

/** Anmeldung und bis zu 4 MB Anhang brauchen länger als ein API-Aufruf. */
export const SMTP_ZEITLIMIT_MS = 25_000;

type Transport = { sendMail(mail: Record<string, unknown>): Promise<{ messageId?: string }> };

function transportFuer(z: SmtpZugang): Transport {
    return nodemailer.createTransport({
        host: z.host,
        port: z.port,
        // 465 ist von Anfang an verschlüsselt, andere Ports (587) müssen auf TLS umschalten.
        secure: z.port === 465,
        requireTLS: true,
        auth: { user: z.benutzer, pass: z.passwort },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 15_000,
        // Inhalte sind immer Zeichenketten, nie Dateien oder Adressen zum Nachladen.
        disableFileAccess: true,
        disableUrlAccess: true,
    }) as unknown as Transport;
}

export function smtpVersender(
    e: { smtp: SmtpZugang; von: string },
    transport: Transport = transportFuer(e.smtp),
): Versender {
    const domain = e.smtp.benutzer.split('@')[1] ?? 'localhost';
    return async (nachricht: MailNachricht, idempotenz: string) => {
        const antwort = await transport.sendMail({
            from: e.von,
            to: nachricht.to,
            subject: nachricht.subject,
            text: nachricht.text,
            html: nachricht.html,
            // Feste Kennung je Vorgang: Kommt dieselbe Mail doppelt, erkennt das Postfach sie.
            messageId: `<${idempotenz}@${domain}>`,
            ...(nachricht.replyTo ? { replyTo: nachricht.replyTo } : {}),
            ...(nachricht.anhaenge?.length
                ? { attachments: nachricht.anhaenge.map((a) => ({ filename: a.dateiname, content: a.inhalt, encoding: 'base64' })) }
                : {}),
        });
        return antwort.messageId ?? null;
    };
}
