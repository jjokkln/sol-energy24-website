// npm run check:livegang: meldet, was vor dem Livegang noch fehlt (exit 1).
import { existsSync, readFileSync } from 'node:fs';
import { isAbsolute, relative } from 'node:path';

const fehlt = [];
const site = readFileSync('src/config/site.ts', 'utf8');
if (/export const HOSTER[^=]*= null/.test(site)) fehlt.push('HOSTER in src/config/site.ts: Name und Anschrift des Hosters für die Datenschutzerklärung.');

const env = ['.env', '.env.production'].filter(existsSync).map((d) => readFileSync(d, 'utf8')).join('\n');
const gesetzt = (name) => Boolean(process.env[name]?.trim()) || new RegExp(`^${name}=[^\\s#]`, 'm').test(env);
const postfach = ['SMTP_HOST', 'SMTP_BENUTZER', 'SMTP_PASSWORT'].filter((n) => !gesetzt(n));
if (postfach.length && !(gesetzt('RESEND_API_KEY') && gesetzt('MAIL_ABSENDER'))) {
    fehlt.push(`${postfach.join(', ')} in .env.production: Ohne Mailzugang kommt keine Anfrage an.`);
}
const ordner = (process.env.ANFRAGEN_ORDNER ?? env.match(/^ANFRAGEN_ORDNER=(.*)$/m)?.[1] ?? '').trim().replace(/^(['"])(.*)\1$/, '$2');
if (!isAbsolute(ordner)) {
    fehlt.push('ANFRAGEN_ORDNER in .env.production: absoluter Pfad für den Zwischenspeicher.');
} else if (!relative(process.cwd(), ordner).startsWith('..')) {
    fehlt.push('ANFRAGEN_ORDNER muss außerhalb des Projektordners liegen.');
}
if (!gesetzt('MAIL_EMPFAENGER')) fehlt.push('MAIL_EMPFAENGER in .env.production: Wohin gehen die Anfragen?');

if (fehlt.length) {
    console.error('Vor dem Livegang fehlt noch:\n' + fehlt.map((f) => `  - ${f}`).join('\n'));
    process.exit(1);
}
console.log('Hoster, Mailzugang und Zwischenspeicher sind eingetragen.');
