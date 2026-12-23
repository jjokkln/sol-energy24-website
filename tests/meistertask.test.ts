// Tests der MeisterTask-Anbindung ohne Netz: `fetch` ist ein Fake.
//
//   npm test
//
// Geprüft wird, was in der Praxis schiefgehen würde: Angaben fehlen in der
// Aufgabe, ein Besucher setzt einen Link in die Aufgabenliste, die API
// lehnt ab oder hängt, der Anhang scheitert und reißt die Aufgabe mit.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
    aufgabeAus,
    meistertaskAnlegen,
    ohneMarkdown,
    type MeistertaskEinstellung,
} from '../src/lib/meistertask/aufgabe';

const EINSTELLUNG: MeistertaskEinstellung = {
    token: 'testtoken',
    spalte: '4711',
    labels: { bestpreis: 99 },
};
const ID = '3f2c9a10-1b7e-4c55-9a53-0d3c1f4e8a77';
const EINGANG = new Date('2026-11-09T10:00:00Z');
const still = { info() {}, warn() {}, error() {} };

function lead(extra: Record<string, unknown> = {}): Record<string, unknown> {
    return {
        typ: 'energie-check',
        vorname: 'Erika',
        nachname: 'Musterfrau',
        email: 'erika_m@beispiel.invalid',
        telefon: '0211 123456',
        plz: '41539',
        gebaeudetyp: 'Einfamilienhaus',
        ...extra,
    };
}

type Aufruf = { url: string; init: RequestInit };

function fakeFetch(antworten: Array<Response | Error>): { abruf: typeof fetch; aufrufe: Aufruf[] } {
    const aufrufe: Aufruf[] = [];
    const abruf = (async (url: RequestInfo | URL, init?: RequestInit) => {
        aufrufe.push({ url: String(url), init: init ?? {} });
        const naechste = antworten.shift();
        if (!naechste) throw new Error('unerwarteter Aufruf');
        if (naechste instanceof Error) throw naechste;
        return naechste;
    }) as typeof fetch;
    return { abruf, aufrufe };
}

const json = (daten: unknown, status = 200) =>
    new Response(JSON.stringify(daten), { status, headers: { 'Content-Type': 'application/json' } });

test('Aufgabe: Name nennt Strecke, Person und Postleitzahl, Notiz alle Angaben', () => {
    const { name, notes } = aufgabeAus(lead(), { id: ID, eingang: EINGANG });
    assert.equal(name, 'Energie-Check: Erika Musterfrau, 41539');
    for (const teil of ['erika_m@beispiel.invalid', '0211 123456', 'Einfamilienhaus', 'Vorgang: 3F2C9A10']) {
        assert.ok(notes.includes(teil), `fehlt: ${teil}`);
    }
});

test('Aufgabe: Links und HTML aus dem Formular werden entschärft', () => {
    assert.equal(ohneMarkdown('[Klick](https://boese.invalid) <b>x</b> `c`'), '\\[Klick\\](https://boese.invalid) \\<b\\>x\\</b\\> \\`c\\`');
    const { name, notes } = aufgabeAus(lead({ vorname: 'Eve\nBcc: x@y.invalid', firma: '[Rechnung](https://boese.invalid)' }), { id: ID, eingang: EINGANG });
    assert.ok(!name.includes('\n'));
    assert.ok(!notes.includes('[Rechnung]('));
    assert.ok(notes.includes('\\[Rechnung\\]'));
});

test('Aufgabe: Bestpreis nennt die Datei als Anhang der Aufgabe, nicht der Mail', () => {
    const { notes } = aufgabeAus(
        { typ: 'bestpreis', name: 'Max Muster', email: 'max@beispiel.invalid', telefon: '1', angebot_datei: 'angebot-Max.pdf' },
        { id: ID, eingang: EINGANG, anhang: 'angebot-Max.pdf' },
    );
    assert.ok(notes.includes('angebot-Max.pdf (Anhang dieser Aufgabe'));
    assert.ok(!notes.includes('Anhang dieser Mail'));
});

test('Anlegen: richtige Spalte, Token, Label; ohne Anhang ein Aufruf', async () => {
    const { abruf, aufrufe } = fakeFetch([json({ id: 123 })]);
    const ergebnis = await meistertaskAnlegen({ einstellung: EINSTELLUNG, lead: lead(), id: ID, abruf, log: still });
    assert.deepEqual(ergebnis, { angelegt: true, anhang: false });
    assert.equal(aufrufe.length, 1);
    assert.equal(aufrufe[0].url, 'https://www.meistertask.com/api/sections/4711/tasks');
    assert.equal((aufrufe[0].init.headers as Record<string, string>).Authorization, 'Bearer testtoken');
    const koerper = JSON.parse(String(aufrufe[0].init.body));
    assert.equal(koerper.name, 'Energie-Check: Erika Musterfrau, 41539');
    assert.equal(koerper.label_ids, undefined, 'kein Label für energie-check hinterlegt');
});

test('Anlegen: Bestpreis mit Label und Anhang', async () => {
    const { abruf, aufrufe } = fakeFetch([json({ id: 555 }), json({ id: 1 })]);
    const ergebnis = await meistertaskAnlegen({
        einstellung: EINSTELLUNG,
        lead: { typ: 'bestpreis', name: 'Max Muster', angebot_datei: 'a.pdf' },
        id: ID,
        anhang: { dateiname: 'a.pdf', inhalt: Buffer.from('PDF').toString('base64') },
        abruf,
        log: still,
    });
    assert.deepEqual(ergebnis, { angelegt: true, anhang: true });
    assert.deepEqual(JSON.parse(String(aufrufe[0].init.body)).label_ids, [99]);
    assert.equal(aufrufe[1].url, 'https://www.meistertask.com/api/tasks/555/attachments');
    const formular = aufrufe[1].init.body as FormData;
    const datei = formular.get('local') as File;
    assert.equal(datei.name, 'a.pdf');
    assert.equal(await datei.text(), 'PDF');
});

test('Anlegen: scheitert nur der Anhang, bleibt die Aufgabe', async () => {
    const { abruf } = fakeFetch([json({ id: 555 }), json({ errors: [] }, 500)]);
    const ergebnis = await meistertaskAnlegen({
        einstellung: EINSTELLUNG,
        lead: { typ: 'bestpreis', name: 'Max Muster' },
        id: ID,
        anhang: { dateiname: 'a.pdf', inhalt: 'UERG' },
        abruf,
        log: still,
    });
    assert.deepEqual(ergebnis, { angelegt: true, anhang: false });
});

test('Anlegen: Ablehnung, Netzfehler und Antwort ohne Kennung werfen nicht und loggen keine Adresse', async () => {
    const zeilen: string[] = [];
    const log = { info() {}, warn() {}, error: (z: string) => zeilen.push(z) };
    for (const antwort of [json({ errors: [{ message: 'forbidden' }] }, 403), new Error('connect erika@beispiel.invalid ECONNRESET'), json({})]) {
        const { abruf } = fakeFetch([antwort]);
        const ergebnis = await meistertaskAnlegen({ einstellung: EINSTELLUNG, lead: lead(), id: ID, abruf, log });
        assert.deepEqual(ergebnis, { angelegt: false, anhang: false });
    }
    assert.equal(zeilen.length, 3);
    assert.ok(zeilen.every((z) => !z.includes('erika') && !z.includes('Musterfrau')));
});

test('Anlegen: hängende API läuft ins Zeitlimit', async () => {
    const haengt = ((_: unknown, init?: RequestInit) =>
        new Promise((_, abbruch) => init?.signal?.addEventListener('abort', () => abbruch(new Error('abgebrochen'))))) as unknown as typeof fetch;
    const ergebnis = await meistertaskAnlegen({ einstellung: EINSTELLUNG, lead: lead(), id: ID, abruf: haengt, log: still, zeitlimitMs: 30 });
    assert.deepEqual(ergebnis, { angelegt: false, anhang: false });
});
