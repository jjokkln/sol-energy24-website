// Tests der Mail-Strecke ohne echten Versand: Der Transport ist ein Fake
// (`Versender`), das Netz wird nie berührt.
//
//   npm test
//
// Geprüft wird, was in der Praxis schiefgehen würde: Felder fehlen in der Mail,
// Nutzereingaben als HTML, Zeilenumbrüche in Betreff und Antwortadresse,
// Bestätigung an Fremde mit fremdem Text, Mailfehler und hängender Versand.
import { smtpVersender, smtpZugang } from '../src/lib/mail/smtp';
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { eingangsUrteil, HONIGFALLE_FELD, MINDESTDAUER_MS, ZEITFALLE_FELD } from '../src/lib/eingangs-falle';
import {
    anredeName,
    benachrichtigung,
    bestaetigung,
    gueltigeEmail,
    kopfzeile,
    type Absender,
    type MailNachricht,
} from '../src/lib/mail/inhalt';
import {
    anfrageMelden,
    logGrund,
    resendVersender,
    type MailEinstellung,
} from '../src/lib/mail/versand';

const ABSENDER: Absender = {
    firma: 'Sol-Energy24',
    inhaber: 'Daniel Rempe',
    strasse: 'In der Au 28',
    plz: '41539',
    ort: 'Dormagen',
    telefon: '+49 (0) 2133 / 8688820',
    email: 'info@sol-energy24.de',
    url: 'https://beispiel.invalid',
};

const EINSTELLUNG: MailEinstellung = {
    schluessel: 're_testschluessel',
    von: 'Sol-Energy24 <anfrage@mail.beispiel.invalid>',
    an: ['info@sol-energy24.de'],
    antwortAn: 'info@sol-energy24.de',
};

const ID = '3f2c9a10-1b7e-4c55-9a53-0d3c1f4e8a77';

/** Ein typischer Energie-Check-Lead, so wie Schritt 8 ihn schickt. */
function lead(extra: Record<string, unknown> = {}): Record<string, unknown> {
    return {
        typ: 'energie-check',
        einstieg: 'pv',
        vorname: 'Erika',
        nachname: 'Musterfrau',
        email: 'erika@beispiel.invalid',
        telefon: '0211 123456',
        plz: '41539',
        stromkosten: '150 – 250 € im Monat',
        gebaeudetyp: 'Einfamilienhaus',
        wohnstatus: 'Ich bin Eigentümer',
        heizung: 'Gas',
        pvBestand: 'noch keine',
        eauto: 'geplant',
        klimaBestand: 'keine',
        ziele: ['Energiekosten senken', 'Unabhängig werden'],
        gewerke: ['Photovoltaik', 'Stromspeicher'],
        angenommeneVorschlaege: [],
        empfehlung: { kwp: 9.6, speicherKwh: 8, jahresverbrauch: 4400, preisVon: 18900, preisBis: 21300, ersparnisJahr: 1500 },
        ...extra,
    };
}

/** Fake-Versender, der jede Mail festhält. */
function fakeVersender(verhalten?: (n: MailNachricht) => Promise<string | null>) {
    const gesendet: { nachricht: MailNachricht; idempotenz: string }[] = [];
    const versender = async (nachricht: MailNachricht, idempotenz: string) => {
        gesendet.push({ nachricht, idempotenz });
        return verhalten ? verhalten(nachricht) : `fake-${gesendet.length}`;
    };
    return { gesendet, versender };
}

function logSammler() {
    const zeilen: string[] = [];
    const nimm = (...teile: unknown[]) => zeilen.push(teile.map(String).join(' '));
    return { zeilen, log: { warn: nimm, error: nimm, info: nimm } };
}

// ------------------------------------------------------------- Benachrichtigung

test('Benachrichtigung: alle Felder des Leads stehen lesbar in Text und HTML', () => {
    const mail = benachrichtigung(lead(), { id: ID, eingang: new Date('2026-10-27T10:15:00Z') });
    for (const erwartet of [
        'Energie-Check', 'Erika Musterfrau', 'erika@beispiel.invalid', '0211 123456', '41539',
        '150 – 250 € im Monat', 'Einfamilienhaus', 'Ich bin Eigentümer', 'Gas', 'noch keine', 'geplant',
        'Energiekosten senken, Unabhängig werden', 'Photovoltaik, Stromspeicher',
        '9,6 kWp', '18.900 €', '21.300 €', '3F2C9A10',
    ]) {
        assert.ok(mail.text.includes(erwartet), `Text ohne „${erwartet}“`);
        assert.ok(mail.html.includes(erwartet.replace(/&/g, '&amp;')), `HTML ohne „${erwartet}“`);
    }
    // Zeitstempel in deutscher Zeit: 10:15 UTC ist am 27.10.2026 11:15 Uhr (MEZ).
    assert.match(mail.text, /Eingang: 27\.10\.2026, 11:15/);
    assert.equal(mail.subject, 'Neue Anfrage (Energie-Check): Erika Musterfrau');
    assert.equal(mail.replyTo, 'erika@beispiel.invalid');
});

test('Benachrichtigung: Gewerbe-Anfrage zeigt Firma und Vorhaben', () => {
    const mail = benachrichtigung(
        { typ: 'gewerbe', firma: 'Muster GmbH', name: 'Max Muster', email: 'max@muster.invalid', telefon: '0211 1', plz: '40213', vorhaben: 'Halle, 300 kWp' },
        { id: ID, eingang: new Date() },
    );
    assert.match(mail.text, /Gewerbe-Anfrage/);
    assert.match(mail.text, /Firma: Muster GmbH/);
    assert.match(mail.text, /Vorhaben: Halle, 300 kWp/);
    assert.equal(mail.subject, 'Neue Anfrage (Gewerbe-Anfrage): Max Muster');
});

test('Benachrichtigung: Bestpreis nennt die angehängte Datei, ohne Anhang steht der Grund da', () => {
    const daten = { typ: 'bestpreis', name: 'Erika', email: 'erika@beispiel.invalid', telefon: '0211 1', angebot_datei: 'angebot-Erika.pdf', upload_hinweis: null };
    const mit = benachrichtigung(daten, { id: ID, eingang: new Date(), angehaengt: 'angebot-Erika.pdf' });
    assert.match(mit.text, /angebot-Erika\.pdf \(als Anhang dieser Mail\)/);
    assert.match(mit.html, /als Anhang dieser Mail/);
    const ohne = benachrichtigung(daten, { id: ID, eingang: new Date(), angehaengt: null });
    assert.match(ohne.text, /konnte nicht angehängt werden/);
});
test('Benachrichtigung: Nutzereingaben werden HTML-maskiert', () => {
    const mail = benachrichtigung(
        lead({ vorname: '<script>alert(1)</script>', nachname: '"><img src=x onerror=alert(2)>', telefon: "'; DROP TABLE leads;--" }),
        { id: ID, eingang: new Date() },
    );
    assert.ok(!mail.html.includes('<script'), 'ungemaskiertes <script im HTML');
    assert.ok(!mail.html.includes('<img src=x'), 'ungemaskiertes <img im HTML');
    assert.ok(mail.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
    assert.ok(mail.html.includes('&quot;&gt;&lt;img src=x onerror=alert(2)&gt;'));
});

test('Benachrichtigung: Zeilenumbruch im Namen kommt nicht in Betreff oder Antwortadresse', () => {
    const mail = benachrichtigung(
        lead({ vorname: 'Max\r\nBcc: boese@beispiel.invalid', email: 'max@beispiel.invalid\r\nBcc: boese@beispiel.invalid' }),
        { id: ID, eingang: new Date() },
    );
    assert.ok(!/[\r\n]/.test(mail.subject), 'Zeilenumbruch im Betreff');
    assert.equal(mail.replyTo, undefined, 'ungültige Adresse darf nicht Reply-To werden');
    assert.ok(mail.subject.length <= 120);
});

test('Benachrichtigung: unbekannte Zusatzfelder erscheinen, begrenzt', () => {
    const viele: Record<string, unknown> = {};
    for (let i = 0; i < 60; i += 1) viele[`feld${i}`] = `wert${i}`;
    const mail = benachrichtigung(lead({ ...viele, lang: 'x'.repeat(5000) }), { id: ID, eingang: new Date() });
    assert.match(mail.text, /Weitere Angabe „feld0“: wert0/);
    assert.ok(!mail.text.includes('wert59'), 'mehr als 20 Zusatzfelder');
    assert.ok(!mail.text.includes('x'.repeat(1001)), 'Wert nicht gekürzt');
});

// ------------------------------------------------------------------ Bestätigung

test('Bestätigung: sachlich, per Du, Zusammenfassung aus festen Auswahlen, Datenschutz-Link, Reply-To', () => {
    const mail = bestaetigung(lead(), { id: ID, absender: ABSENDER, antwortAn: 'info@sol-energy24.de' });
    assert.equal(mail.subject, 'Deine Anfrage bei Sol-Energy24 ist eingegangen');
    assert.match(mail.text, /^Hallo Erika,/);
    assert.match(mail.text, /wir haben deine Anfrage erhalten/);
    for (const erwartet of ['Photovoltaik, Stromspeicher', 'Einfamilienhaus', '41539', 'Gas', 'Energiekosten senken, Unabhängig werden']) {
        assert.ok(mail.text.includes(erwartet), `Zusammenfassung ohne „${erwartet}“`);
    }
    assert.ok(mail.text.includes('https://beispiel.invalid/datenschutz'));
    assert.ok(mail.html.includes('href="https://beispiel.invalid/datenschutz"'));
    assert.equal(mail.replyTo, 'info@sol-energy24.de');
    // Keine Zusagen und keine Preise: weder Fristen noch Euro-Beträge. Einzige
    // Ausnahme ist die Zeile „Stromkosten“, die die Auswahl des Besuchers zeigt.
    const ohneStromkosten = mail.text.split('\n').filter((z) => !z.includes('Stromkosten')).join('\n');
    assert.ok(!/€|Stunden|Werktag|innerhalb|garantier|kostenlos|Festpreis/i.test(ohneStromkosten), 'Zusage oder Preis in der Bestätigung');
    assert.ok(!mail.text.includes('18.900'), 'Richtpreis in der Bestätigung');
});

test('Bestätigung: Freitext und unbekannte Werte aus dem Formular kommen nicht vor', () => {
    const boese = lead({
        vorname: 'Gewinne jetzt 1000 Euro unter https://boese.invalid',
        nachname: 'Egal',
        vorhaben: 'Klick auf https://boese.invalid/phishing',
        firma: 'Boese GmbH https://boese.invalid',
        heizung: 'Heizung <b>boese</b> https://boese.invalid',
        gebaeudetyp: 'Villa mit Link https://boese.invalid',
        plz: '12345 https://boese.invalid',
        ziele: ['Energiekosten senken', 'Schau auf https://boese.invalid'],
        gewerke: ['Photovoltaik', 'https://boese.invalid'],
        zusatz: 'https://boese.invalid',
    });
    const mail = bestaetigung(boese, { id: ID, absender: ABSENDER, antwortAn: 'info@sol-energy24.de' });
    assert.ok(!mail.text.includes('boese.invalid'), 'Fremdtext im Text');
    assert.ok(!mail.html.includes('boese.invalid'), 'Fremdtext im HTML');
    assert.ok(!mail.text.includes('Gewinne'), 'Freitext als Anrede');
    assert.match(mail.text, /^Hallo,/);
    // Was eine feste Auswahl ist, bleibt: Das erste Ziel und das erste Gewerk.
    assert.ok(mail.text.includes('Energiekosten senken'));
    assert.ok(mail.text.includes('Photovoltaik'));
});

test('Bestätigung: Vorname nur als einfacher Name', () => {
    assert.equal(anredeName({ vorname: 'Hans-Peter' }), 'Hans-Peter');
    assert.equal(anredeName({ vorname: 'Anna Maria' }), 'Anna Maria');
    assert.equal(anredeName({ vorname: "O'Brien" }), "O'Brien");
    assert.equal(anredeName({ vorname: 'Zoë' }), 'Zoë');
    assert.equal(anredeName({ vorname: 'a b c' }), '');
    assert.equal(anredeName({ vorname: 'x\nBcc: a@b.de' }), '');
    assert.equal(anredeName({ vorname: '<b>' }), '');
    assert.equal(anredeName({ vorname: '' }), '');
    assert.equal(anredeName({}), '');
});

test('Bestätigung: Bestpreis nennt die Datei nur, wenn sie angekommen ist', () => {
    const daten = { typ: 'bestpreis', name: 'Erika', email: 'erika@beispiel.invalid', telefon: '0211 1', angebot_datei: 'x.pdf' };
    const mit = bestaetigung(daten, { id: ID, absender: ABSENDER, antwortAn: 'info@sol-energy24.de', dateiGespeichert: true });
    const ohne = bestaetigung(daten, { id: ID, absender: ABSENDER, antwortAn: 'info@sol-energy24.de', dateiGespeichert: false });
    assert.match(mit.text, /Datei ist bei uns angekommen/);
    assert.ok(!/Datei ist bei uns angekommen/.test(ohne.text));
});

// ----------------------------------------------------------------- Adressprüfung

test('gueltigeEmail lässt nur eine einzelne einfache Adresse durch', () => {
    assert.equal(gueltigeEmail('erika@beispiel.de'), 'erika@beispiel.de');
    assert.equal(gueltigeEmail('  erika.m+test@sub.beispiel.de '), 'erika.m+test@sub.beispiel.de');
    for (const schlecht of [
        '', 'ohne-at', 'a@b', 'a@b.d', 'a b@c.de', 'a@b.de\nBcc: x@y.de', 'a@b.de, c@d.de', 'a@b.de;c@d.de',
        '"Name" <a@b.de>', 'a@b..de', '.a@b.de', 'a.@b.de', 'a@b.de>', `${'a'.repeat(250)}@b.de`, 42, null, undefined,
    ]) {
        assert.equal(gueltigeEmail(schlecht), null, `„${String(schlecht)}“ hätte abgelehnt werden müssen`);
    }
});

test('kopfzeile entfernt Zeilenumbrüche und Steuerzeichen und kürzt', () => {
    assert.equal(kopfzeile('a\r\nb c\u0000d'), 'a b c d');
    assert.equal(kopfzeile('x'.repeat(500)).length, 120);
});

// ----------------------------------------------------------------- Ablauf

test('Ablauf: Benachrichtigung an den Kunden, danach Bestätigung an den Absender', async () => {
    const { gesendet, versender } = fakeVersender();
    const { log, zeilen } = logSammler();
    const ergebnis = await anfrageMelden({
        lead: lead(), id: ID, einstellung: EINSTELLUNG, versender, absender: ABSENDER, log,
        bestaetigungErlaubt: async () => true,
    });
    assert.deepEqual(ergebnis, { eingerichtet: true, benachrichtigt: true, bestaetigt: true });
    assert.equal(gesendet.length, 2);
    assert.deepEqual(gesendet[0].nachricht.to, ['info@sol-energy24.de']);
    assert.equal(gesendet[0].nachricht.replyTo, 'erika@beispiel.invalid');
    assert.deepEqual(gesendet[1].nachricht.to, ['erika@beispiel.invalid']);
    assert.equal(gesendet[1].nachricht.replyTo, 'info@sol-energy24.de');
    assert.notEqual(gesendet[0].idempotenz, gesendet[1].idempotenz);
    assert.ok(zeilen.every((z) => !z.includes('erika@beispiel.invalid')), 'Adresse im Log');
});

test('Ablauf: ohne E-Mail des Absenders keine Bestätigung, die Prüfung wird nicht einmal gefragt', async () => {
    const { gesendet, versender } = fakeVersender();
    let gefragt = 0;
    const ergebnis = await anfrageMelden({
        lead: lead({ email: '' }), id: ID, einstellung: EINSTELLUNG, versender, absender: ABSENDER, log: logSammler().log,
        bestaetigungErlaubt: async () => { gefragt += 1; return true; },
    });
    assert.equal(gesendet.length, 1);
    assert.equal(gefragt, 0);
    assert.deepEqual(ergebnis, { eingerichtet: true, benachrichtigt: true, bestaetigt: false });
});

test('Ablauf: ungültige Adresse bekommt keine Bestätigung', async () => {
    const { gesendet, versender } = fakeVersender();
    await anfrageMelden({
        lead: lead({ email: 'a@b.de, c@d.de' }), id: ID, einstellung: EINSTELLUNG, versender, absender: ABSENDER, log: logSammler().log,
        bestaetigungErlaubt: async () => true,
    });
    assert.equal(gesendet.length, 1);
    assert.ok(gesendet.every((g) => !g.nachricht.to.includes('c@d.de')));
});

test('Ablauf: Prüfung nicht bestanden oder fehlgeschlagen → Benachrichtigung ja, Bestätigung nein', async () => {
    for (const pruefung of [async () => false, async () => { throw new Error('Datenbank weg'); }]) {
        const { gesendet, versender } = fakeVersender();
        const ergebnis = await anfrageMelden({
            lead: lead(), id: ID, einstellung: EINSTELLUNG, versender, absender: ABSENDER, log: logSammler().log,
            bestaetigungErlaubt: pruefung,
        });
        assert.equal(gesendet.length, 1);
        assert.deepEqual(ergebnis, { eingerichtet: true, benachrichtigt: true, bestaetigt: false });
    }
});

test('Ablauf: Mail nicht eingerichtet → nichts wird gesendet, eine Logzeile', async () => {
    const { gesendet, versender } = fakeVersender();
    const { log, zeilen } = logSammler();
    const ergebnis = await anfrageMelden({
        lead: lead(), id: ID, einstellung: null, versender, absender: ABSENDER, log,
        bestaetigungErlaubt: async () => true,
    });
    assert.equal(gesendet.length, 0);
    assert.deepEqual(ergebnis, { eingerichtet: false, benachrichtigt: false, bestaetigt: false });
    assert.equal(zeilen.length, 1);
    assert.match(zeilen[0], /Mail nicht eingerichtet/);
});

test('Ablauf: Fehler des Versenders wirft nicht, steht ohne Adressen im Log, die Bestätigung versucht es trotzdem', async () => {
    const { gesendet, versender } = fakeVersender(async (n) => {
        throw new Error(`Resend 422 validation_error: Invalid to ${n.to[0]}`);
    });
    const { log, zeilen } = logSammler();
    const ergebnis = await anfrageMelden({
        lead: lead(), id: ID, einstellung: EINSTELLUNG, versender, absender: ABSENDER, log,
        bestaetigungErlaubt: async () => true,
    });
    assert.deepEqual(ergebnis, { eingerichtet: true, benachrichtigt: false, bestaetigt: false });
    assert.equal(gesendet.length, 2);
    const fehlerzeilen = zeilen.filter((z) => z.includes('fehlgeschlagen'));
    assert.equal(fehlerzeilen.length, 2);
    for (const z of zeilen) {
        assert.ok(!/@/.test(z), `Adresse im Log: ${z}`);
        assert.ok(!z.includes('Musterfrau'), 'Name im Log');
    }
});

test('Ablauf: hängender Versand wird nach dem Zeitlimit abgebrochen und blockiert nicht', async () => {
    const { versender } = fakeVersender(() => new Promise(() => { /* antwortet nie */ }));
    const start = Date.now();
    const ergebnis = await anfrageMelden({
        lead: lead(), id: ID, einstellung: EINSTELLUNG, versender, absender: ABSENDER, log: logSammler().log,
        bestaetigungErlaubt: async () => true, zeitlimitMs: 30,
    });
    assert.ok(Date.now() - start < 1000, 'Zeitlimit greift nicht');
    assert.deepEqual(ergebnis, { eingerichtet: true, benachrichtigt: false, bestaetigt: false });
});

// ----------------------------------------------------------------- Resend

test('resendVersender: Schlüssel, Idempotenz, Reply-To und Zeitlimit, Fehler werden geworfen', async () => {
    let gesehen: { url: string; init: RequestInit } | null = null;
    const abruf = (async (url: string, init: RequestInit) => {
        gesehen = { url, init };
        return new Response(JSON.stringify({ id: 'abc-123' }), { status: 200 });
    }) as unknown as typeof fetch;
    const senden = resendVersender({ schluessel: 're_geheim', von: 'A <a@b.invalid>' }, abruf);
    const kennung = await senden({ to: ['x@y.invalid'], subject: 'S', text: 'T', html: '<p>T</p>', replyTo: 'r@y.invalid' }, 'idem-1');
    assert.equal(kennung, 'abc-123');
    assert.ok(gesehen);
    const g = gesehen as { url: string; init: RequestInit };
    assert.equal(g.url, 'https://api.resend.com/emails');
    const kopf = g.init.headers as Record<string, string>;
    assert.equal(kopf.Authorization, 'Bearer re_geheim');
    assert.equal(kopf['Idempotency-Key'], 'idem-1');
    const body = JSON.parse(String(g.init.body));
    assert.equal(body.from, 'A <a@b.invalid>');
    assert.deepEqual(body.to, ['x@y.invalid']);
    assert.equal(body.reply_to, 'r@y.invalid');
    assert.ok(g.init.signal instanceof AbortSignal);

    const kaputt = resendVersender(
        { schluessel: 're_geheim', von: 'A <a@b.invalid>' },
        (async () => new Response(JSON.stringify({ name: 'validation_error', message: 'The domain is not verified' }), { status: 403 })) as unknown as typeof fetch,
    );
    await assert.rejects(() => kaputt({ to: ['x@y.invalid'], subject: 'S', text: 'T', html: 'T' }, 'i'), /Resend 403 validation_error/);
});

test('logGrund entfernt Adressen', () => {
    assert.equal(logGrund(new Error('Invalid to erika@beispiel.de und max@x.org')), 'Invalid to [Adresse] und [Adresse]');
});

// ----------------------------------------------------------------- Fallen

test('Fallen: Honigfeld gefüllt → Bot; fehlender oder zu junger Zeitstempel → Verdacht; sonst ok', () => {
    const jetzt = 1_800_000_000_000;
    assert.equal(HONIGFALLE_FELD, 'zusatzinfo_hp');
    assert.equal(ZEITFALLE_FELD, 'bereit_seit');
    assert.deepEqual(eingangsUrteil('http://spam.invalid', jetzt - 60_000, jetzt), { art: 'bot', grund: 'Honigfalle' });
    assert.equal(eingangsUrteil(undefined, undefined, jetzt).art, 'verdacht');
    assert.equal(eingangsUrteil('', 'nichts', jetzt).art, 'verdacht');
    assert.equal(eingangsUrteil('', 0, jetzt).art, 'verdacht');
    assert.equal(eingangsUrteil('', jetzt - MINDESTDAUER_MS + 1, jetzt).art, 'verdacht');
    assert.equal(eingangsUrteil('', jetzt - MINDESTDAUER_MS, jetzt).art, 'ok');
    assert.equal(eingangsUrteil('  ', String(jetzt - 20_000), jetzt).art, 'ok');
    assert.equal(eingangsUrteil(null, jetzt - 20_000, jetzt).art, 'ok');
});

test('Ablauf: der Anhang hängt nur an der Benachrichtigung, nicht an der Bestätigung', async () => {
    const { gesendet, versender } = fakeVersender();
    await anfrageMelden({
        lead: { ...lead(), angebot_datei: 'angebot-Erika.pdf' }, id: ID, einstellung: EINSTELLUNG, versender, absender: ABSENDER,
        anhang: { dateiname: 'angebot-Erika.pdf', inhalt: 'JVBERi0=' },
        bestaetigungErlaubt: async () => true,
    });
    assert.equal(gesendet.length, 2);
    assert.deepEqual(gesendet[0].nachricht.anhaenge, [{ dateiname: 'angebot-Erika.pdf', inhalt: 'JVBERi0=' }]);
    assert.equal(gesendet[1].nachricht.anhaenge, undefined);
});

test('resendVersender: Anhänge gehen als attachments an Resend', async () => {
    let koerper: { attachments?: { filename: string; content: string }[] } = {};
    const abruf = (async (_url: unknown, init: { body: string }) => {
        koerper = JSON.parse(init.body);
        return new Response(JSON.stringify({ id: 'x1' }), { status: 200 });
    }) as unknown as typeof fetch;
    const senden = resendVersender({ schluessel: 'k', von: 'a <a@b.invalid>' }, abruf);
    await senden({ to: ['x@y.invalid'], subject: 's', text: 't', html: 'h', anhaenge: [{ dateiname: 'a.pdf', inhalt: 'QQ==' }] }, 'id1');
    assert.deepEqual(koerper.attachments, [{ filename: 'a.pdf', content: 'QQ==' }]);
});

// ------------------------------------------------------- SMTP (Google-Postfach)

test('smtpVersender: Absender, Reply-To, Anhang als Base64 und feste Kennung; Fehler werden geworfen', async () => {
    const smtp = { host: 'smtp.invalid', port: 465, benutzer: 'chef@b.invalid', passwort: 'x' };
    let mail: Record<string, unknown> = {};
    const senden = smtpVersender({ smtp, von: 'A <chef@b.invalid>' }, {
        sendMail: async (m) => { mail = m; return { messageId: String(m.messageId) }; },
    });
    const kennung = await senden(
        { to: ['x@y.invalid'], subject: 'S', text: 'T', html: '<p>T</p>', replyTo: 'r@y.invalid', anhaenge: [{ dateiname: 'a.pdf', inhalt: 'QUJD' }] },
        'anfrage-1',
    );
    assert.equal(kennung, '<anfrage-1@b.invalid>');
    assert.equal(mail.from, 'A <chef@b.invalid>');
    assert.equal(mail.replyTo, 'r@y.invalid');
    assert.deepEqual(mail.attachments, [{ filename: 'a.pdf', content: 'QUJD', encoding: 'base64' }]);

    const kaputt = smtpVersender({ smtp, von: 'A <chef@b.invalid>' }, { sendMail: async () => { throw new Error('535 Bad credentials'); } });
    await assert.rejects(() => kaputt({ to: ['x@y.invalid'], subject: 'S', text: 'T', html: 'T' }, 'i'), /535/);
});

test('smtpZugang: Standard-Postfach, eigenes Postfach, und nichts bei halben Angaben', () => {
    const standard = { host: 'smtp.invalid', port: 465, benutzer: 'chef@b.invalid' };
    assert.equal(smtpZugang({}, standard), null);
    assert.deepEqual(smtpZugang({ SMTP_PASSWORT: 'ab cd' }, standard), { zugang: { ...standard, passwort: 'abcd' }, eigenes: false });
    const eigen = { SMTP_PASSWORT: 'ab cd', SMTP_HOST: 'mail.invalid', SMTP_BENUTZER: 'web@c.invalid' };
    assert.deepEqual(smtpZugang(eigen, standard), { zugang: { host: 'mail.invalid', port: 465, benutzer: 'web@c.invalid', passwort: 'ab cd' }, eigenes: true });
    assert.equal(smtpZugang({ ...eigen, SMTP_PORT: '587' }, standard)?.zugang.port, 587);
    assert.equal(smtpZugang({ ...eigen, SMTP_HOST: '' }, standard), null);
    assert.equal(smtpZugang({ ...eigen, SMTP_BENUTZER: undefined }, standard), null);
    assert.equal(smtpZugang({ ...eigen, SMTP_BENUTZER: 'web@c.invalid>\nBcc: x@y' }, standard), null);
    assert.equal(smtpZugang({ ...eigen, SMTP_PORT: 'abc' }, standard), null);
});
