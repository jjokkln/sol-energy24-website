import 'server-only';
import { MAIL, SITE } from '@/config/site';
import { gueltigeEmail, type Absender } from './inhalt';
import { smtpZugang } from './smtp';
import type { MailEinstellung } from './versand';

/*
 * Die Mail-Konfiguration aus der Umgebung. Zwei Wege, SMTP hat Vorrang:
 *
 *   SMTP_PASSWORT    App-Passwort des Google-Postfachs `MAIL.smtp.benutzer`
 *                    (src/config/site.ts). Mehr braucht es nicht.
 *   SMTP_HOST, SMTP_BENUTZER, SMTP_PORT
 *                    optional: ein anderes Postfach statt des Google-Postfachs
 *
 * oder Resend mit `RESEND_API_KEY` und `MAIL_ABSENDER`. Ohne einen der Wege
 * geht KEINE Mail raus und die Anfrage ist nicht zugestellt (keine Datenbank).
 *
 *   RESEND_API_KEY   domain-gescopter Schlüssel aus dem Resend-Team von Sol-Energy24
 *   MAIL_ABSENDER    Adresse auf der verifizierten Domain, z. B.
 *                    „Sol-Energy24 <anfrage@mail.sol-energy24.de>“
 *   MAIL_EMPFAENGER  optional, mehrere mit Komma; sonst `MAIL.empfaengerStandard`
 *                    (`dr@danielrempe.de`, src/config/site.ts)
 *
 * ⚠️ Die Datenschutzerklärung nennt genau den Anbieter, den `mailAnbieter()`
 * liefert (beim Bauen ausgewertet): Nach dem Setzen der Variablen muss deshalb neu
 * gebaut werden, damit Seite und Versand denselben Stand haben.
 */

export function mailEinstellung(): MailEinstellung | null {
    const roh = process.env.MAIL_EMPFAENGER?.trim();
    const an = (roh ? roh.split(',') : [MAIL.empfaengerStandard])
        .map((a) => gueltigeEmail(a))
        .filter((a): a is string => a !== null);
    if (an.length === 0) return null;

    const smtp = smtpZugang(process.env, MAIL.smtp);
    if (smtp) {
        return {
            smtp: smtp.zugang,
            schluessel: '',
            von: `${SITE.firma} <${smtp.zugang.benutzer}>`,
            an,
            antwortAn: MAIL.antwortAn,
        };
    }

    const schluessel = process.env.RESEND_API_KEY?.trim();
    const von = process.env.MAIL_ABSENDER?.trim();
    // Ein Zeilenumbruch im Absender wäre eine eingeschleuste Kopfzeile.
    if (!schluessel || !von || /[\r\n]/.test(von) || !von.includes('@')) return null;
    return { schluessel, von, an, antwortAn: MAIL.antwortAn };
}

/** Welcher Dienst die Mails verschickt, für die Datenschutzerklärung. */
export function mailAnbieter(): 'google' | 'postfach' | 'resend' | null {
    const e = mailEinstellung();
    if (!e) return null;
    if (!e.smtp) return 'resend';
    return smtpZugang(process.env, MAIL.smtp)?.eigenes ? 'postfach' : 'google';
}

export function mailAbsender(): Absender {
    return {
        firma: SITE.firma,
        inhaber: SITE.inhaber,
        strasse: SITE.strasse,
        plz: SITE.plz,
        ort: SITE.ort,
        telefon: SITE.telefon,
        email: SITE.email,
        url: SITE.url,
    };
}
