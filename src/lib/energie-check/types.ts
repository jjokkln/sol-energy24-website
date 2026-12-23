/**
 * Datenmodell des Energie-Checks.
 *
 * Bewusst ohne 'use client': Typen, Kennungen und Validierung werden von
 * Server- und Client-Komponenten importiert (Next-16-Regel).
 */

export type Einstieg = 'pv' | 'waermepumpe' | 'klima' | 'speicher';

export type Stromkosten = 'bis100' | '100-150' | '150-250' | 'ueber250' | 'unbekannt';
export type Gebaeudetyp = 'efh' | 'dhh' | 'reihenhaus' | 'mfh' | 'gewerbe';
export type Wohnstatus = 'eigentuemer' | 'neubau' | 'kaufplan' | 'miete';
export type Heizung = 'gas' | 'oel' | 'fernwaerme' | 'waermepumpe' | 'nachtspeicher' | 'unbekannt';
export type PvBestand = 'keine' | 'ohne_speicher' | 'mit_speicher' | 'unbekannt';
export type EAuto = 'vorhanden' | 'geplant' | 'nein' | 'unbekannt';
export type KlimaBestand = 'vorhanden' | 'keine' | 'unbekannt';
export type AnlagenGroesse = 'bis5' | '5bis10' | 'ueber10' | 'unbekannt';
export type Raeume = 'einer' | 'zweiDrei' | 'vierPlus' | 'unbekannt';

export type Ziel =
    | 'kosten'
    | 'unabhaengigkeit'
    | 'heizung'
    | 'sommer'
    | 'eauto'
    | 'beratung';

export type GewerkId = 'pv' | 'speicher' | 'wallbox' | 'notstrom' | 'waermepumpe' | 'klima';

export type Gewerke = Record<GewerkId, boolean>;

export interface EnergieCheckDaten {
    einstieg: Einstieg;

    // Schritt 1
    stromkosten: Stromkosten | '';
    // Schritt 2
    gebaeudetyp: Gebaeudetyp | '';
    wohnstatus: Wohnstatus | '';
    // Schritt 3
    plz: string;
    // Schritt 4
    heizung: Heizung | '';
    pvBestand: PvBestand | '';
    eauto: EAuto | '';
    klimaBestand: KlimaBestand | '';
    // Einstiegsspezifisch
    anlagenGroesse: AnlagenGroesse | '';
    raeume: Raeume | '';
    // Schritt 5
    ziele: Ziel[];
    // Schritt 6
    gewerke: Gewerke;
    // Schritt 8
    vorname: string;
    nachname: string;
    email: string;
    telefon: string;

    /** Aus Sparrechner oder Paketklick übernommen. */
    verbrauchKwh: number | null;
    strompreis: number | null;
    paket: string | null;
}

/** Kennung eines Schritts — auch serverseitig zum Prüfen von `?start=`. */
export const EINSTIEGE: Einstieg[] = ['pv', 'waermepumpe', 'klima', 'speicher'];

export function istEinstieg(wert: string | undefined | null): wert is Einstieg {
    return !!wert && (EINSTIEGE as string[]).includes(wert);
}
