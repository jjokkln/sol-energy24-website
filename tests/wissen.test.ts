// Hält das Chatbot-Wissen sauber (src/content/chatbot-wissen.ts):
//  - AGB_TEXT ist wortgleich zu dem, was /agb zeigt (sonst zitiert der Bot etwas anderes als die Seite)
//  - die Suche liefert zur Frage passende Abschnitte und immer die Unternehmensangaben
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { AGB_TEXT, passendeAbschnitte } from '../src/content/chatbot-wissen';

const wurzel = new URL('../', import.meta.url);
const lies = (pfad: string) => readFileSync(new URL(pfad, wurzel), 'utf8');

function normal(text: string): string {
    return text
        .replace(/&quot;|[„“”"«»]/g, '"')
        .replace(/[’‘']/g, "'")
        .replace(/­/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

test('Wissen: AGB_TEXT enthält jeden Absatz der Seite /agb wortgleich', () => {
    const seite = lies('src/app/agb/page.tsx');
    const absaetze = [...seite.matchAll(/<(p|h3)[^>]*>([\s\S]*?)<\/\1>/g)]
        .map((m) => normal(m[2].replace(/<[^>]+>/g, '')))
        .filter((t) => t.length > 30);
    assert.ok(absaetze.length > 50, 'zu wenige Absätze gefunden, Auswertung der Seite kaputt');
    const wissen = normal(AGB_TEXT);
    const fehlend = absaetze.filter((a) => !wissen.includes(a));
    assert.deepEqual(fehlend.map((a) => a.slice(0, 80)), [], 'Absätze der Seite fehlen oder weichen in AGB_TEXT ab');
});

test('Wissen: Frage zur Gewährleistung findet einen AGB-Abschnitt, Unternehmensangaben sind immer dabei', () => {
    const treffer = passendeAbschnitte('Wie lange gilt die Gewährleistung?');
    assert.ok(treffer.length >= 2, 'kein AGB-Abschnitt gefunden');
    assert.ok(treffer.some((t) => /Gewährleistung/i.test(t)), 'kein Abschnitt zur Gewährleistung');
    assert.ok(treffer[treffer.length - 1].startsWith('Unternehmensangaben Sol-Energy24'));
});

test('Wissen: Frage ohne Treffer liefert nur die Unternehmensangaben', () => {
    const treffer = passendeAbschnitte('xyzzy plugh');
    assert.equal(treffer.length, 1);
});
