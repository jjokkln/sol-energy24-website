import assert from 'node:assert/strict';
import { test } from 'node:test';
import { anschluss, FENSTER_MS, MAX_JE_ANSCHLUSS, MAX_OHNE_ADRESSE, neueBremse } from '../src/lib/ip-bremse';

test('nimmt nur die vom eigenen Webserver angehängte Adresse', () => {
    assert.equal(anschluss('1.1.1.1, 203.0.113.7'), '203.0.113.7');
    assert.equal(anschluss(null), null);
    assert.equal(anschluss('127.0.0.1'), null);
    assert.equal(anschluss('::ffff:127.0.0.1'), null);
});

test('fasst IPv6 je /64-Netz zusammen', () => {
    assert.equal(anschluss('2001:db8:1:2:aaaa::1'), anschluss('2001:db8:1:2:bbbb:0:0:9'));
    assert.equal(anschluss('2001:db8::1'), '2001:db8:0:0');
    assert.notEqual(anschluss('2001:db8:1:2::1'), anschluss('2001:db8:1:3::1'));
});

test('bremst je Anschluss und gibt nach dem Zeitfenster wieder frei', () => {
    const erlaubt = neueBremse();
    for (let i = 0; i < MAX_JE_ANSCHLUSS; i++) assert.equal(erlaubt('203.0.113.7', 1000), true);
    assert.equal(erlaubt('203.0.113.7', 1000), false);
    assert.equal(erlaubt('203.0.113.8', 1000), true);
    assert.equal(erlaubt('203.0.113.7', 1000 + FENSTER_MS), true);
});

test('ohne Adresse gilt die höhere gemeinsame Grenze', () => {
    const erlaubt = neueBremse();
    for (let i = 0; i < MAX_OHNE_ADRESSE; i++) assert.equal(erlaubt(null, 1000), true);
    assert.equal(erlaubt(null, 1000), false);
});
