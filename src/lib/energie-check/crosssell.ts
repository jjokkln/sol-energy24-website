import type { EnergieCheckDaten, GewerkId } from './types';

export interface Interjektion {
    id: string;
    /** Gewerk, das der Vorschlag hinzufügt — wird als Tracking-Property genutzt. */
    gewerk: GewerkId;
    text: string;
    cta: string;
}

/**
 * Fachlicher Hinweis, kein Werbebanner: eine Zeile Begründung, ein Ja-Button.
 * Das Nein ist immer genauso leicht — der Vorschlag wird schlicht nicht
 * angenommen, es gibt kein Modal und keine Vorauswahl.
 */
export function interjektionen(daten: EnergieCheckDaten): Interjektion[] {
    const liste: Interjektion[] = [];
    const g = daten.gewerke;

    // Wärmepumpe gewünscht, keine PV vorhanden
    if (g.waermepumpe && !g.pv && daten.pvBestand === 'keine') {
        liste.push({
            id: 'wp_ohne_pv',
            gewerk: 'pv',
            text: 'Eine Wärmepumpe erhöht deinen Stromverbrauch deutlich. Sollen wir prüfen, ob sich eine PV-Anlage zur Eigenversorgung für dein Gebäude rechnet?',
            cta: 'Ja, mitberechnen',
        });
    }

    // PV gewünscht, fossile Heizung
    if (g.pv && !g.waermepumpe && (daten.heizung === 'gas' || daten.heizung === 'oel')) {
        liste.push({
            id: 'pv_mit_fossil',
            gewerk: 'waermepumpe',
            text: 'Mit eigenem Solarstrom wird eine Wärmepumpe deutlich wirtschaftlicher — und sie ist über die BEG förderfähig. Mitprüfen?',
            cta: 'Ja, mitberechnen',
        });
    }

    // PV vorhanden, kein Speicher
    if (daten.pvBestand === 'ohne_speicher' && !g.speicher) {
        liste.push({
            id: 'speicher_nachruesten',
            gewerk: 'speicher',
            text: 'Deine bestehende Anlage speist vermutlich viel Strom ungenutzt ein. Speichernachrüstung mitprüfen?',
            cta: 'Ja, mitberechnen',
        });
    }

    // E-Auto vorhanden oder geplant, keine Wallbox
    if ((daten.eauto === 'vorhanden' || daten.eauto === 'geplant') && !g.wallbox) {
        liste.push({
            id: 'wallbox',
            gewerk: 'wallbox',
            text: 'Mit Überschussladen tankst du dein Auto zum Preis deines eigenen Solarstroms statt zum Netztarif. Wallbox mitplanen?',
            cta: 'Ja, mitplanen',
        });
    }

    // Ziel Wohnkomfort im Sommer
    if (daten.ziele.includes('sommer') && !g.klima && daten.klimaBestand !== 'vorhanden') {
        liste.push({
            id: 'klima_sommer',
            gewerk: 'klima',
            text: 'Eine Klimaanlage mit eigenem Solarstrom kühlt genau dann günstig, wenn die Sonne am stärksten scheint. Mitplanen?',
            cta: 'Ja, mitplanen',
        });
    }

    return liste;
}

/**
 * Vorauswahl der Gewerke aus Bestand und Zielen. Der empfohlene Zustand ist in
 * Schritt 6 vorausgewählt, der Besucher kann jedes Gewerk abwählen.
 */
export function empfohleneGewerke(daten: EnergieCheckDaten): Record<GewerkId, boolean> {
    const hatPv = daten.pvBestand === 'ohne_speicher' || daten.pvBestand === 'mit_speicher';

    const pv = daten.einstieg !== 'speicher' && !hatPv;
    const speicher =
        daten.pvBestand !== 'mit_speicher' &&
        (daten.ziele.includes('unabhaengigkeit') || daten.ziele.includes('kosten') || daten.einstieg === 'speicher');

    return {
        pv,
        speicher,
        wallbox: daten.eauto === 'vorhanden' || daten.ziele.includes('eauto'),
        notstrom: false,
        waermepumpe:
            daten.einstieg === 'waermepumpe' ||
            daten.ziele.includes('heizung') ||
            (daten.heizung === 'nachtspeicher' && daten.ziele.includes('kosten')),
        klima: daten.einstieg === 'klima' || daten.ziele.includes('sommer'),
    };
}
