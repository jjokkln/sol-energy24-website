/**
 * BEG-Förderung für Wärmepumpen.
 *
 * ⚠️ Die Sätze sind NICHT freigegeben. Fördersätze ändern sich häufig; eine
 * Zahl auf der Seite ist gegenüber dem Besucher eine Aussage und gegenüber dem
 * Wettbewerb angreifbar. Deshalb:
 *
 *   FOERDERUNG.freigegeben = false  → es erscheint der qualitative Block
 *                                     (den Antrag stellt der Kunde, AGB 4.10),
 *                                     ohne Prozentsatz und ohne Betrag.
 *   FOERDERUNG.freigegeben = true   → Prozentsätze und geschätzter Betrag
 *                                     erscheinen, immer mit Stand-Datum und
 *                                     Vorbehalt.
 *
 * Vor dem Umlegen: Sätze, Deckel und Stand-Datum mit Sol-Energy24 gegenprüfen.
 */
export const FOERDERUNG = {
    freigegeben: true,
    /** Datum, auf das sich die Sätze beziehen. Erscheint sichtbar auf der Seite. */
    stand: '23.09.2026',
    /** Prozentpunkte. */
    grundfoerderung: 30,
    klimageschwindigkeitsbonus: 20,
    einkommensbonus: 30,
    effizienzbonus: 5,
    maximalsatz: 70,
    /** Förderfähige Höchstkosten für die erste Wohneinheit, in Euro. */
    hoechstkostenErsteWohneinheit: 30000,
} as const;

export interface Foerderschaetzung {
    /** Realistisch erreichbarer Satz für die erkannte Konstellation. */
    satz: number;
    /** Geschätzter Zuschuss in Euro. */
    betrag: number;
    /** Welche Bausteine in den Satz eingerechnet wurden. */
    bausteine: string[];
}

/**
 * Schätzt den realistisch erreichbaren Satz — nicht den Maximalprozentsatz.
 * Der Einkommensbonus bleibt außen vor: Er hängt am Haushaltseinkommen, und
 * danach fragt der Energie-Check bewusst nicht.
 */
export function schaetzeFoerderung(params: {
    heizungAlt: string;
    kostenWaermepumpe: number;
}): Foerderschaetzung | null {
    if (!FOERDERUNG.freigegeben) return null;

    const bausteine = ['Grundförderung'];
    let satz: number = FOERDERUNG.grundfoerderung;

    // Der Klimageschwindigkeitsbonus setzt den Austausch einer alten
    // fossilen oder Nachtspeicherheizung voraus.
    if (['gas', 'oel', 'nachtspeicher'].includes(params.heizungAlt)) {
        satz += FOERDERUNG.klimageschwindigkeitsbonus;
        bausteine.push('Klimageschwindigkeits-Bonus');
    }

    satz = Math.min(satz, FOERDERUNG.maximalsatz);
    const foerderfaehig = Math.min(params.kostenWaermepumpe, FOERDERUNG.hoechstkostenErsteWohneinheit);

    return { satz, betrag: (foerderfaehig * satz) / 100, bausteine };
}
