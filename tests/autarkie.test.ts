import assert from 'node:assert/strict';
import { test } from 'node:test';
import { autarkieMitWaermepumpe, type Ausbau } from '../src/lib/energie-check/autarkie';

const STUFEN: Ausbau[] = ['nur-wp', 'solar', 'solar-speicher'];

test('Strom-Autarkie liegt im gemessenen Bereich (Fraunhofer ISE, WP-QS 2025)', () => {
    assert.equal(autarkieMitWaermepumpe(4000, 20000, 'nur-wp').stromAutarkie, 0);
    assert.equal(autarkieMitWaermepumpe(4000, 20000, 'solar').stromAutarkie, 24);
    assert.equal(autarkieMitWaermepumpe(4000, 20000, 'solar-speicher').stromAutarkie, 47);
});

test('Anteile ergeben immer 100 und steigen mit jeder Ausbaustufe', () => {
    for (let haushalt = 1500; haushalt <= 10000; haushalt += 500) {
        for (let heizung = 5000; heizung <= 40000; heizung += 1000) {
            const e = STUFEN.map((s) => autarkieMitWaermepumpe(haushalt, heizung, s));
            for (const x of e) {
                assert.equal(x.umwelt + x.solar + x.netz, 100);
                assert.ok(x.netz > 0 && x.solar >= 0);
            }
            assert.ok(e[0].autarkie < e[1].autarkie && e[1].autarkie < e[2].autarkie);
        }
    }
});
