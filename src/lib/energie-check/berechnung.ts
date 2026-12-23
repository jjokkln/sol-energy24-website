import { ANNAHMEN, MONATSBETRAG, VERBRAUCH_FALLBACK } from './constants';
import type { EnergieCheckDaten, Gewerke } from './types';
import { KOMPLETT_PAKETE } from '@/config/site';

/**
 * Richtpreis einer Anlage aus den Festpreis-Paketen (`KOMPLETT_PAKETE`,
 * 2026-10-31): zwischen zwei Paketen linear nach kWp, darunter mit dem kWp-Preis
 * des kleinsten Pakets, darüber mit der Steigung der letzten beiden. Der Speicher
 * gehört zum Paket; die Größe stimmt Sol-Energy24 in der Beratung ab.
 */
export function richtpreisAusPaketen(kwp: number): number {
    const p = KOMPLETT_PAKETE.pakete;
    if (kwp <= p[0].kwp) return Math.round((kwp * p[0].festpreis) / p[0].kwp);
    for (let i = 1; i < p.length; i++) {
        if (kwp <= p[i].kwp) {
            const t = (kwp - p[i - 1].kwp) / (p[i].kwp - p[i - 1].kwp);
            return Math.round(p[i - 1].festpreis + t * (p[i].festpreis - p[i - 1].festpreis));
        }
    }
    const a = p[p.length - 2];
    const b = p[p.length - 1];
    const steigung = (b.festpreis - a.festpreis) / (b.kwp - a.kwp);
    return Math.round(b.festpreis + (kwp - b.kwp) * steigung);
}

/** Monatlicher Stromabschlag aus der Auswahl in Schritt 1. */
export function monatsbetrag(daten: EnergieCheckDaten): number | null {
    if (daten.verbrauchKwh && daten.strompreis) {
        return (daten.verbrauchKwh * daten.strompreis) / 12;
    }
    if (!daten.stromkosten) return null;
    return MONATSBETRAG[daten.stromkosten];
}

/**
 * Was der Besucher in 20 Jahren an seinen Versorger zahlt, wenn nichts
 * passiert — mit jährlicher Preissteigerung. Der Anker aus Schritt 1.
 */
export function kostenIn20Jahren(monat: number): number {
    const { preissteigerung: p, projektionsJahre: n } = ANNAHMEN;
    const jahresbetrag = monat * 12;
    // Geometrische Reihe: a * (q^n - 1) / (q - 1)
    return jahresbetrag * ((Math.pow(1 + p, n) - 1) / p);
}

/** Jahresverbrauch — aus Abschlag, aus Rechner-Übergabe oder aus Gebäudetyp. */
export function jahresverbrauch(daten: EnergieCheckDaten): number {
    if (daten.verbrauchKwh) return daten.verbrauchKwh;

    const strompreis = daten.strompreis || ANNAHMEN.strompreis;
    const betrag = daten.stromkosten ? MONATSBETRAG[daten.stromkosten] : null;

    let basis = betrag
        ? (betrag * 12) / strompreis
        : VERBRAUCH_FALLBACK[daten.gebaeudetyp || 'efh'];

    if (daten.eauto === 'vorhanden') basis += ANNAHMEN.mehrverbrauchEauto;
    return Math.round(basis);
}

/**
 * Anlagengröße aus dem Strombedarf — eine Funktion für Sparrechner und
 * Energie-Check, damit auf der Seite nicht zwei Zahlen für denselben Fall
 * stehen.
 *
 * Faustregel: Die Anlage erzeugt rund das 1,4-fache des Jahresverbrauchs.
 */
export function dimensioniere(bedarfKwh: number, maxKwp = 20): number {
    const kwpRoh = (bedarfKwh * 1.4) / ANNAHMEN.ertragProKwp;
    const gedeckelt = Math.min(Math.max(kwpRoh, 4), maxKwp);
    return Math.round(gedeckelt * 2) / 2;
}

/** Anlagengröße in kWp, auf halbe kWp gerundet und auf sinnvolle Grenzen. */
export function anlagengroesse(daten: EnergieCheckDaten): number {
    let bedarf = jahresverbrauch(daten);

    if (daten.gewerke.waermepumpe) bedarf += ANNAHMEN.mehrverbrauchWaermepumpe;
    if (daten.gewerke.wallbox && daten.eauto !== 'vorhanden') bedarf += ANNAHMEN.mehrverbrauchEauto;

    return dimensioniere(bedarf, daten.gebaeudetyp === 'mfh' ? 30 : 20);
}

/**
 * Speichergröße nach Verbrauch, nicht nach Anlagengröße.
 *
 * Faustregel: rund 1 kWh je 1.000 kWh Jahresverbrauch. An die kWp gekoppelt
 * wuchs der Speicher mit jeder Wärmepumpe mit und trieb den Preis in Bereiche,
 * die niemand mehr als Richtwert liest.
 */
export function speichergroesse(daten: EnergieCheckDaten): number {
    if (!daten.gewerke.speicher) return 0;
    const verbrauch = jahresverbrauch(daten) + (daten.gewerke.waermepumpe ? ANNAHMEN.mehrverbrauchWaermepumpe : 0);
    return Math.min(Math.max(Math.round(verbrauch / 1000), 5), 15);
}

export interface Ergebnis {
    kwp: number;
    speicherKwh: number;
    autarkie: number;
    jahresverbrauch: number;
    produktion: number;
    eigenverbrauch: number;
    einspeisung: number;
    ersparnisJahr: number;
    preisVon: number;
    preisBis: number;
    stromkostenHeuteMonat: number;
    reststromMonat: number;
    /** Nur gesetzt, wenn Finanzierungskonditionen freigegeben sind. */
    rateMonat: number | null;
}

export function berechneErgebnis(
    daten: EnergieCheckDaten,
    finanzierung: { effektivzins: number; laufzeitJahre: number } | null,
): Ergebnis {
    const strompreis = daten.strompreis || ANNAHMEN.strompreis;
    const verbrauch = jahresverbrauch(daten) + (daten.gewerke.waermepumpe ? ANNAHMEN.mehrverbrauchWaermepumpe : 0);

    const kwp = anlagengroesse(daten);
    const speicherKwh = speichergroesse(daten);
    const autarkie = speicherKwh > 0 ? ANNAHMEN.autarkieMitSpeicher : ANNAHMEN.autarkieOhneSpeicher;

    const produktion = kwp * ANNAHMEN.ertragProKwp;
    const eigenverbrauch = Math.min(verbrauch * autarkie, produktion);
    const einspeisung = Math.max(0, produktion - eigenverbrauch);

    // Ohne Einspeisevergütung: Sie entfällt für neue Anlagen ab dem 01.01.2027.
    // Gerechnet wird nur, was im Haus bleibt.
    const ersparnisJahr = eigenverbrauch * strompreis;

    const richtpreis = richtpreisAusPaketen(kwp);

    const stromkostenHeuteMonat = (verbrauch * strompreis) / 12;
    const reststromMonat = ((verbrauch - eigenverbrauch) * strompreis) / 12;

    let rateMonat: number | null = null;
    if (finanzierung && finanzierung.laufzeitJahre > 0) {
        const i = finanzierung.effektivzins / 100 / 12;
        const n = finanzierung.laufzeitJahre * 12;
        rateMonat = i === 0 ? richtpreis / n : (richtpreis * i) / (1 - Math.pow(1 + i, -n));
    }

    return {
        kwp,
        speicherKwh,
        autarkie,
        jahresverbrauch: verbrauch,
        produktion,
        eigenverbrauch,
        einspeisung,
        ersparnisJahr,
        preisVon: richtpreis * (1 - ANNAHMEN.spanne),
        preisBis: richtpreis * (1 + ANNAHMEN.spanne),
        stromkostenHeuteMonat,
        reststromMonat,
        rateMonat,
    };
}

export interface Schnellrechnung {
    kwp: number;
    speicherKwh: number;
    produktion: number;
    eigenverbrauch: number;
    einspeisung: number;
    ersparnisJahr: number;
    ersparnis20Jahre: number;
    systempreis: number;
    amortisationJahre: number;
    kostenHeuteMonat: number;
    reststromMonat: number;
}

/**
 * Der Sparrechner auf der Startseite. Gleiche Auslegungslogik wie im
 * Energie-Check — die alte Fassung rechnete pauschal mit 10 kWp und 10 kWh
 * Speicher, unabhängig vom Verbrauch. Bei einem 5.000-kWh-Haushalt war die
 * Anlage damit deutlich zu groß, der Preis zu hoch und die Amortisation
 * künstlich lang.
 */
export function schnellrechnung(
    verbrauchKwh: number,
    strompreis: number,
): Schnellrechnung {
    const kwp = dimensioniere(verbrauchKwh);
    const speicherKwh = Math.min(Math.max(Math.round(verbrauchKwh / 1000), 5), 15);

    const produktion = kwp * ANNAHMEN.ertragProKwp;
    const eigenverbrauch = Math.min(verbrauchKwh * ANNAHMEN.autarkieMitSpeicher, produktion);
    const einspeisung = Math.max(0, produktion - eigenverbrauch);

    // Ohne Einspeisevergütung, siehe `berechneErgebnis`.
    const ersparnisJahr = eigenverbrauch * strompreis;

    let ersparnis20Jahre = 0;
    for (let jahr = 0; jahr < ANNAHMEN.projektionsJahre; jahr++) {
        const preisImJahr = strompreis * Math.pow(1 + ANNAHMEN.preissteigerung, jahr);
        ersparnis20Jahre += eigenverbrauch * preisImJahr;
    }

    const systempreis = richtpreisAusPaketen(kwp);

    return {
        kwp,
        speicherKwh,
        produktion,
        eigenverbrauch,
        einspeisung,
        ersparnisJahr,
        ersparnis20Jahre,
        systempreis,
        amortisationJahre: systempreis / ersparnisJahr,
        kostenHeuteMonat: (verbrauchKwh * strompreis) / 12,
        reststromMonat: ((verbrauchKwh - eigenverbrauch) * strompreis) / 12,
    };
}

export function euro(wert: number, nachkomma = 0): string {
    return wert.toLocaleString('de-DE', {
        minimumFractionDigits: nachkomma,
        maximumFractionDigits: nachkomma,
    }) + ' €';
}

/** Rundet auf volle Hundert, damit Richtwerte nicht nach Festpreis aussehen. */
export function aufHundert(wert: number): number {
    return Math.round(wert / 100) * 100;
}

export function gewaehlteGewerke(gewerke: Gewerke): string[] {
    return (Object.keys(gewerke) as (keyof Gewerke)[]).filter((k) => gewerke[k]);
}
