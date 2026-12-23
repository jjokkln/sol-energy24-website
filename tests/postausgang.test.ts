import assert from 'node:assert/strict';
import { mkdtemp, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { ablegen, anfragenOrdner, entfernen, MAX_EINTRAEGE, wartende, type Eintrag } from '../src/lib/postausgang/speicher';
import { pause, zustellen, type Werkzeuge } from '../src/lib/postausgang/zustellung';

const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const eintrag = (n = 1, mehr: Partial<Eintrag> = {}): Eintrag => ({
    id: id(n), eingang: n, lead: { typ: 'gewerbe', name: 'Tésta' }, anhang: { dateiname: 'a.pdf', inhalt: 'QUJD' },
    verdacht: null, bestaetigen: true, offen: [], versuche: 0, naechster: 0, ...mehr,
});

async function mitOrdner(f: (ordner: string) => Promise<void>) {
    const basis = await mkdtemp(join(tmpdir(), 'anfragen-'));
    try { await f(join(basis, 'neu')); } finally { await rm(basis, { recursive: true, force: true }); }
}

function spiel(kaputt: string[], empfaenger = ['a@x.invalid', 'b@x.invalid']) {
    const log = { gesendet: [] as string[], bestaetigt: 0, abgelegt: [] as Eintrag[], entfernt: 0 };
    const w: Werkzeuge = {
        empfaenger,
        sende: async (_, an) => { if (kaputt.includes(an)) throw new Error('535'); log.gesendet.push(an); return true; },
        bestaetige: async () => { log.bestaetigt++; },
        ablegen: async (e) => { log.abgelegt.push(e); },
        entfernen: async () => { log.entfernt++; },
        jetzt: () => 1000,
    };
    return { w, log };
}

test('nur absolute Pfade gelten als Ordner', () => {
    assert.equal(anfragenOrdner({}), null);
    assert.equal(anfragenOrdner({ ANFRAGEN_ORDNER: 'anfragen' }), null);
    assert.equal(anfragenOrdner({ ANFRAGEN_ORDNER: ' /home/x/anfragen ' }), '/home/x/anfragen');
});

test('ablegen, lesen, entfernen; nur der eigene Benutzer darf lesen', () => mitOrdner(async (o) => {
    assert.deepEqual(await wartende(o), { eintraege: [], unlesbar: 0 });
    await ablegen(o, eintrag(2));
    await ablegen(o, eintrag(1));
    assert.deepEqual((await wartende(o)).eintraege, [eintrag(1), eintrag(2)]);
    assert.equal((await stat(o)).mode & 0o777, 0o700);
    assert.equal((await stat(join(o, `${id(1)}.json`))).mode & 0o777, 0o600);
    await entfernen(o, id(1));
    await entfernen(o, id(2));
    assert.deepEqual(await readdir(o), []);
}));

test('unlesbare Dateien werden gezählt und bleiben liegen, fremde Pfade abgewiesen', () => mitOrdner(async (o) => {
    await ablegen(o, eintrag(1));
    await writeFile(join(o, `${id(2)}.json`), '{"id":');
    const r = await wartende(o);
    assert.equal(r.eintraege.length, 1);
    assert.equal(r.unlesbar, 1);
    assert.equal((await readdir(o)).length, 2);
    await assert.rejects(ablegen(o, eintrag(3, { id: '../../boese' })));
}));

test('voller Speicher wirft bei neuen Anfragen, nicht beim Fortschreiben', () => mitOrdner(async (o) => {
    await ablegen(o, eintrag(0));
    await Promise.all(Array.from({ length: MAX_EINTRAEGE - 1 }, (_, i) => writeFile(join(o, `${id(i + 1)}.json`), '{}')));
    await assert.rejects(ablegen(o, eintrag(MAX_EINTRAEGE)), /voll/);
    await ablegen(o, eintrag(0, { versuche: 5 }));
}));

test('alles zugestellt: Datei weg, eine Bestätigung', async () => {
    const { w, log } = spiel([]);
    assert.deepEqual(await zustellen(eintrag(), w), { angekommen: true, offen: [] });
    assert.deepEqual([log.gesendet, log.entfernt, log.abgelegt.length, log.bestaetigt], [['a@x.invalid', 'b@x.invalid'], 1, 0, 1]);
});

test('ein Empfänger fällt aus: nur er bleibt offen, niemand bekommt etwas doppelt', async () => {
    const erst = spiel(['a@x.invalid']);
    await zustellen(eintrag(), erst.w);
    const rest = erst.log.abgelegt[0];
    assert.deepEqual([rest.offen, rest.versuche, rest.bestaetigen, rest.naechster], [['a@x.invalid'], 1, false, 1000 + pause(1)]);
    assert.deepEqual([erst.log.entfernt, erst.log.bestaetigt], [0, 1]);
    const dann = spiel([]);
    await zustellen(rest, dann.w);
    assert.deepEqual([dann.log.gesendet, dann.log.entfernt, dann.log.bestaetigt], [['a@x.invalid'], 1, 0]);
});

test('nichts zugestellt oder kein Versand eingerichtet: Anfrage bleibt liegen, keine Bestätigung', async () => {
    for (const { w, log } of [spiel(['a@x.invalid', 'b@x.invalid']), spiel([], [])]) {
        assert.equal((await zustellen(eintrag(), w)).angekommen, false);
        assert.deepEqual([log.entfernt, log.bestaetigt, log.abgelegt[0].bestaetigen], [0, 0, true]);
    }
});
