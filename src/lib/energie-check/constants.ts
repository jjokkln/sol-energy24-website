import type {
    AnlagenGroesse, EAuto, Gebaeudetyp, GewerkId, Heizung, KlimaBestand,
    PvBestand, Raeume, Stromkosten, Wohnstatus, Ziel,
} from './types';

/** Labels für Anzeige UND für den Lead-Datensatz — eine Quelle, keine zwei. */
export const LABEL = {
    stromkosten: {
        bis100: 'bis 100 € im Monat',
        '100-150': '100 – 150 € im Monat',
        '150-250': '150 – 250 € im Monat',
        ueber250: 'über 250 € im Monat',
        unbekannt: 'weiß ich nicht genau',
    } satisfies Record<Stromkosten, string>,
    gebaeudetyp: {
        efh: 'Einfamilienhaus',
        dhh: 'Doppelhaushälfte',
        reihenhaus: 'Reihenhaus',
        mfh: 'Mehrfamilienhaus',
        gewerbe: 'Gewerbe',
    } satisfies Record<Gebaeudetyp, string>,
    wohnstatus: {
        eigentuemer: 'Ich bin Eigentümer',
        neubau: 'Ich baue gerade',
        kaufplan: 'Ich plane den Kauf',
        miete: 'Ich miete',
    } satisfies Record<Wohnstatus, string>,
    heizung: {
        gas: 'Gas',
        oel: 'Öl',
        fernwaerme: 'Fernwärme',
        waermepumpe: 'Wärmepumpe',
        nachtspeicher: 'Nachtspeicher',
        unbekannt: 'weiß ich nicht',
    } satisfies Record<Heizung, string>,
    pvBestand: {
        keine: 'noch keine',
        ohne_speicher: 'vorhanden, ohne Speicher',
        mit_speicher: 'vorhanden, mit Speicher',
        unbekannt: 'weiß ich nicht',
    } satisfies Record<PvBestand, string>,
    eauto: {
        vorhanden: 'habe eins',
        geplant: 'geplant',
        nein: 'nein',
        unbekannt: 'weiß ich nicht',
    } satisfies Record<EAuto, string>,
    klimaBestand: {
        vorhanden: 'vorhanden',
        keine: 'keine',
        unbekannt: 'weiß ich nicht',
    } satisfies Record<KlimaBestand, string>,
    anlagenGroesse: {
        bis5: 'bis 5 kWp',
        '5bis10': '5 – 10 kWp',
        ueber10: 'über 10 kWp',
        unbekannt: 'weiß ich nicht',
    } satisfies Record<AnlagenGroesse, string>,
    raeume: {
        einer: 'ein Raum',
        zweiDrei: 'zwei bis drei Räume',
        vierPlus: 'vier oder mehr Räume',
        unbekannt: 'weiß ich noch nicht',
    } satisfies Record<Raeume, string>,
    ziele: {
        kosten: 'Energiekosten senken',
        unabhaengigkeit: 'Unabhängig werden',
        heizung: 'Heizung ersetzen',
        sommer: 'Wohnkomfort im Sommer',
        eauto: 'E-Auto mit eigenem Strom laden',
        beratung: 'Ich brauche Beratung',
    } satisfies Record<Ziel, string>,
    gewerke: {
        pv: 'Photovoltaik',
        speicher: 'Stromspeicher',
        wallbox: 'Wallbox',
        notstrom: 'Notstrom',
        waermepumpe: 'Wärmepumpe',
        klima: 'Klimaanlage',
    } satisfies Record<GewerkId, string>,
} as const;

/** Was ein Gewerk am Ergebnis ändert — eine Zeile, wie im Auftrag verlangt. */
export const GEWERK_WIRKUNG: Record<GewerkId, string> = {
    pv: 'Erzeugt deinen eigenen Strom — Grundlage für alles Weitere.',
    speicher: 'Hebt deine Unabhängigkeit von rund 30 % auf rund 70 %.',
    wallbox: 'Lädt dein Auto mit Solarüberschuss statt mit Netzstrom.',
    notstrom: 'Hält bei Stromausfall die wichtigsten Steckdosen am Netz.',
    waermepumpe: 'Ersetzt deine Heizung — förderfähig über die BEG.',
    klima: 'Kühlt im Sommer genau dann, wenn dein Dach am meisten liefert.',
};

/** Rechenannahmen. Die Preise stehen in `KOMPLETT_PAKETE` (`src/config/site.ts`). */
export const ANNAHMEN = {
    /** Ertrag je kWp und Jahr in NRW, konservativ (wie im Sparrechner). */
    ertragProKwp: 950,
    /** Autarkiegrad ohne / mit Speicher. */
    autarkieOhneSpeicher: 0.3,
    autarkieMitSpeicher: 0.7,
    /** Fallback-Strompreis, falls der Besucher nichts anderes angibt. */
    strompreis: 0.4,
    /** Jährliche Strompreissteigerung für die 20-Jahres-Hochrechnung. */
    preissteigerung: 0.03,
    projektionsJahre: 20,
    /** Preisspanne um den Richtwert, die im Ergebnis gezeigt wird. */
    spanne: 0.06,
    /** Ladebedarf E-Auto in kWh/Jahr, für die Anlagenauslegung. */
    mehrverbrauchEauto: 2500,
    /** Strombedarf einer Wärmepumpe in kWh/Jahr (EFH, Richtwert). */
    mehrverbrauchWaermepumpe: 4000,
} as const;

/** Mittlerer Monatsbetrag je Auswahlfeld, für Hochrechnung und Auslegung. */
export const MONATSBETRAG: Record<Stromkosten, number | null> = {
    bis100: 80,
    '100-150': 125,
    '150-250': 200,
    ueber250: 300,
    unbekannt: null,
};

/** Fallback-Jahresverbrauch je Gebäudetyp, wenn der Betrag unbekannt ist. */
export const VERBRAUCH_FALLBACK: Record<Gebaeudetyp, number> = {
    efh: 4400,
    dhh: 3800,
    reihenhaus: 3200,
    mfh: 6000,
    gewerbe: 12000,
};

export const SCHRITT_TITEL = [
    'Deine Stromkosten',
    'Dein Zuhause',
    'Dein Standort',
    'Deine Ausstattung',
    'Dein Ziel',
    'Deine Empfehlung',
    'Dein Ergebnis',
    'Dein Kontakt',
] as const;

export const SCHRITTE_GESAMT = SCHRITT_TITEL.length;

/** Endowed Progress: Der Klick auf den CTA war schon eine Investition. */
export const PROGRESS_START = 25;

export function fortschritt(schritt: number): number {
    const anteil = (schritt - 1) / SCHRITTE_GESAMT;
    return Math.round(PROGRESS_START + anteil * (100 - PROGRESS_START));
}
