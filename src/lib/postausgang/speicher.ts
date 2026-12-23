/**
 * Zwischenspeicher für Anfragen: eine Datei je Anfrage, bis sie zugestellt ist.
 *
 * Der Ordner kommt aus `ANFRAGEN_ORDNER` und muss ein absoluter Pfad außerhalb
 * des Projekts sein: Der Build leert `.next`, und im Web-Verzeichnis hätten
 * Kundendaten nichts zu suchen. Nur der eigene Benutzer darf lesen (0700/0600).
 */
import { constants } from 'node:fs';
import { access, mkdir, open, readdir, readFile, rename, rm } from 'node:fs/promises';
import { isAbsolute, join } from 'node:path';
import type { LeadDaten } from '../mail/inhalt';

export type Eintrag = {
    id: string;
    /** Zeitpunkt des Eingangs, ms seit 1970. */
    eingang: number;
    lead: LeadDaten;
    anhang: { dateiname: string; inhalt: string } | null;
    /** Grund, wenn der Spamschutz angeschlagen hat. Die Anfrage geht trotzdem raus. */
    verdacht: string | null;
    /** Bekommt der Absender noch eine Bestätigung? */
    bestaetigen: boolean;
    /** Empfänger, die die Anfrage noch nicht haben. Leer: noch keinem zugestellt. */
    offen: string[];
    versuche: number;
    /** Nächster Zustellversuch, ms seit 1970. */
    naechster: number;
};

/** Schutz vor einer vollen Platte. */
export const MAX_EINTRAEGE = 500;

const DATEI = /^[0-9a-f-]{36}\.json$/;

export function anfragenOrdner(env: Record<string, string | undefined> = process.env): string | null {
    const pfad = env.ANFRAGEN_ORDNER?.trim();
    return pfad && isAbsolute(pfad) ? pfad : null;
}

function datei(ordner: string, id: string): string {
    const name = `${id}.json`;
    if (!DATEI.test(name)) throw new Error('Ungültige Kennung');
    return join(ordner, name);
}

/** Schreibt vollständig oder gar nicht: erst daneben, dann umbenennen. Wirft bei Fehlern. */
export async function ablegen(ordner: string, eintrag: Eintrag): Promise<void> {
    const ziel = datei(ordner, eintrag.id);
    await mkdir(ordner, { recursive: true, mode: 0o700 });
    const vorhanden = (await readdir(ordner)).filter((n) => DATEI.test(n));
    if (vorhanden.length >= MAX_EINTRAEGE && !vorhanden.includes(`${eintrag.id}.json`)) throw new Error('Zwischenspeicher voll');
    const neben = `${ziel}.neu`;
    const h = await open(neben, 'w', 0o600);
    try {
        await h.writeFile(JSON.stringify(eintrag));
        await h.sync();
    } finally {
        await h.close();
    }
    await rename(neben, ziel);
}

export async function entfernen(ordner: string, id: string): Promise<void> {
    await rm(datei(ordner, id), { force: true });
}

/** Alle wartenden Anfragen, älteste zuerst. Unlesbare Dateien bleiben liegen und werden gezählt. */
export async function wartende(ordner: string): Promise<{ eintraege: Eintrag[]; unlesbar: number }> {
    let namen: string[];
    try {
        namen = (await readdir(ordner)).filter((n) => DATEI.test(n));
    } catch (fehler) {
        if ((fehler as NodeJS.ErrnoException).code === 'ENOENT') return { eintraege: [], unlesbar: 0 };
        throw fehler;
    }
    const eintraege: Eintrag[] = [];
    let unlesbar = 0;
    for (const name of namen) {
        try {
            const e = JSON.parse(await readFile(join(ordner, name), 'utf8')) as Eintrag;
            if (`${e.id}.json` !== name || !e.lead || !Array.isArray(e.offen)) throw new Error('unvollständig');
            eintraege.push(e);
        } catch (fehler) {
            // Eben zugestellt und gelöscht ist kein Fehler.
            if ((fehler as NodeJS.ErrnoException).code !== 'ENOENT') unlesbar++;
        }
    }
    return { eintraege: eintraege.sort((a, b) => a.eingang - b.eingang), unlesbar };
}

export async function beschreibbar(ordner: string): Promise<boolean> {
    try {
        await mkdir(ordner, { recursive: true, mode: 0o700 });
        await access(ordner, constants.R_OK | constants.W_OK | constants.X_OK);
        return true;
    } catch {
        return false;
    }
}
