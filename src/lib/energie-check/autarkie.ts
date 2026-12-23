import { ANNAHMEN } from './constants';

/**
 * Autarkie-Rechner der Wärmepumpen-Seite: Wie viel der Energie für Strom und
 * Wärme muss nicht zugekauft werden?
 *
 * Die Wärmepumpe läuft vor allem im Winter, wenn das Dach wenig liefert. Ihr
 * Solaranteil ist deshalb viel kleiner als der des Haushaltsstroms (Richtwerte).
 * Gegenprobe: Mit 4.000 kWh Haushaltsstrom und 20.000 kWh Gas ergeben sich 24 %
 * Strom-Autarkie ohne und 47 % mit Speicher. Das Fraunhofer ISE hat in
 * Bestandsgebäuden 25 bis 40 % bzw. 32 bis 62 % gemessen (WP-QS, November 2025).
 */
export const WAERMEPUMPE = {
    /** Mittlere Jahresarbeitszahl von Luft-Wasser-Wärmepumpen im Bestand (Fraunhofer ISE, WP-QS 2025). */
    jahresarbeitszahl: 3.4,
    /** Nutzungsgrad der alten Gas- oder Ölheizung: So viel vom Brennstoff kommt als Wärme an. */
    nutzungsgradAlt: 0.9,
    solaranteilOhneSpeicher: 0.2,
    solaranteilMitSpeicher: 0.3,
} as const;

export type Ausbau = 'nur-wp' | 'solar' | 'solar-speicher';

export interface AutarkieErgebnis {
    /** Anteile an der gesamten Energie, zusammen 100, ganze Prozent. */
    umwelt: number;
    solar: number;
    netz: number;
    /** Nicht zugekauft: umwelt + solar. */
    autarkie: number;
    /** Anteil des Stroms (Haushalt und Wärmepumpe) vom eigenen Dach. */
    stromAutarkie: number;
    stromWaermepumpeKwh: number;
}

export function autarkieMitWaermepumpe(haushaltKwh: number, brennstoffKwh: number, ausbau: Ausbau): AutarkieErgebnis {
    const waerme = brennstoffKwh * WAERMEPUMPE.nutzungsgradAlt;
    const stromWp = waerme / WAERMEPUMPE.jahresarbeitszahl;
    const [anteilHaushalt, anteilWp] = {
        'nur-wp': [0, 0],
        solar: [ANNAHMEN.autarkieOhneSpeicher, WAERMEPUMPE.solaranteilOhneSpeicher],
        'solar-speicher': [ANNAHMEN.autarkieMitSpeicher, WAERMEPUMPE.solaranteilMitSpeicher],
    }[ausbau];

    const solarKwh = haushaltKwh * anteilHaushalt + stromWp * anteilWp;
    const gesamt = haushaltKwh + waerme;
    const umwelt = Math.round(((waerme - stromWp) / gesamt) * 100);
    const solar = Math.round((solarKwh / gesamt) * 100);

    return {
        umwelt,
        solar,
        netz: 100 - umwelt - solar,
        autarkie: umwelt + solar,
        stromAutarkie: Math.round((solarKwh / (haushaltKwh + stromWp)) * 100),
        stromWaermepumpeKwh: stromWp,
    };
}
