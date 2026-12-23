// npm run check:livegang: meldet, was vor dem Livegang noch fehlt (exit 1).
import { existsSync, readFileSync } from 'node:fs';

const fehlt = [];
const site = readFileSync('src/config/site.ts', 'utf8');
if (/export const HOSTER[^=]*= null/.test(site)) fehlt.push('HOSTER in src/config/site.ts: Name und Anschrift des Hosters für die Datenschutzerklärung.');

const env = ['.env', '.env.production'].filter(existsSync).map((d) => readFileSync(d, 'utf8')).join('\n');
const gesetzt = (name) => Boolean(process.env[name]?.trim()) || new RegExp(`^${name}=[^\\s#]`, 'm').test(env);
if (!gesetzt('SMTP_PASSWORT') && !(gesetzt('RESEND_API_KEY') && gesetzt('MAIL_ABSENDER'))) {
    fehlt.push('SMTP_PASSWORT in .env.production: Ohne Mailzugang kommt keine Anfrage an.');
}

if (fehlt.length) {
    console.error('Vor dem Livegang fehlt noch:\n' + fehlt.map((f) => `  - ${f}`).join('\n'));
    process.exit(1);
}
console.log('Hoster und Mailzugang sind eingetragen.');
