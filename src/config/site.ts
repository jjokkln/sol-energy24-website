/**
 * Zentrale Stelle für Betriebsdaten und für Aussagen, die vom Kunden
 * freigegeben sein müssen.
 *
 * Regel: Was hier auf `null` oder `false` steht, ist NICHT bestätigt und wird
 * auf der Seite nicht behauptet. Erst wenn Daniel Rempe die Angabe bestätigt
 * hat, wird der Wert hier gesetzt — dann erscheint der zugehörige Baustein
 * automatisch. Keine Zahl direkt in eine Komponente schreiben.
 */

export const SITE = {
    firma: 'Sol-Energy24',
    inhaber: 'Daniel Rempe',
    /** Anschrift. */
    strasse: 'In der Au 28',
    plz: '41539',
    ort: 'Dormagen',
    telefon: '+49 (0) 2133 / 8688820',
    telefonHref: 'tel:+4921338688820',
    email: 'info@sol-energy24.de',
    /**
     * Adresse der Seite, für Links in Mails, Canonical, Sitemap und robots.txt.
     */
    url: 'https://sol-energy24.de',
    /** Gesicht im Quadrat für kleine Flächen, ganzes Bild (3:4) für /ueber-uns. */
    portrait: '/daniel-rempe-kopf.jpg',
    portraitGross: '/daniel-rempe.jpg',
} as const;

/**
 * Hoster der Website, erscheint in der Datenschutzerklärung (Art. 13 DSGVO).
 * Mit dem Hoster muss Sol-Energy24 einen Vertrag über Auftragsverarbeitung haben.
 * Bei einem Umzug hier ändern und neu bauen.
 */
export const HOSTER: { name: string; anschrift: string; serverstandort: string } | null = {
    name: 'Mittwald CM Service GmbH & Co. KG',
    anschrift: 'Königsberger Straße 4-6, 32339 Espelkamp',
    serverstandort: 'Deutschland',
};

/**
 * Mails zu Anfragen (Benachrichtigung an den Kunden, Bestätigung an den
 * Absender). Versand erst, wenn `SMTP_PASSWORT` gesetzt ist
 * (oder Resend mit `RESEND_API_KEY` und `MAIL_ABSENDER`), siehe `src/lib/mail/umgebung.ts`.
 *
 * Empfänger der Benachrichtigung: Umgebung `MAIL_EMPFAENGER` (mehrere mit
 * Komma), sonst diese Adresse. 
 * Antworten auf die Bestätigung gehen immer an `antwortAn`, nicht an die
 * Empfängerliste (die darf später auch ein MeisterTask-Postfach enthalten).
 */
export const MAIL = {
    empfaengerStandard: 'dr@danielrempe.de',
    /** Google-Workspace-Postfach, über das die Seite verschickt (App-Passwort: `SMTP_PASSWORT`). */
    smtp: { host: 'smtp.gmail.com', port: 465, benutzer: 'dr@danielrempe.de' },
    antwortAn: SITE.email,
} as const;

/**
 * Komplett-Pakete der Startseite: Festpreise inklusive Montage.
 * Probe: Module × 480 W = kWp (21 → 10,08 · 33 → 15,84 · 42 → 20,16).
 */
export const KOMPLETT_PAKETE = {
    modul: 'AIKO 480 W All Black Glas-Glas Gen3',
    modulWatt: 480,
    system: 'GoodWe ESA ALL-IN-ONE',
    fussnote: 'Festpreis für 1 Modulfeld bis 6 m Traufhöhe.',
    pakete: [
        { kwp: 10.08, module: 21, speicherKwh: 8, festpreis: 13890 },
        { kwp: 15.84, module: 33, speicherKwh: 16, festpreis: 18990 },
        { kwp: 20.16, module: 42, speicherKwh: 24, festpreis: 23890 },
    ],
} as const;

/**
 * Führt Sol-Energy24 Wärmepumpe und Klimatechnik mit eigenem Personal aus?
 *
 * 'unbestaetigt' → abgeschwächte, immer haltbare Formulierung
 *                  („Ein Vertrag, ein Ansprechpartner, eine Verantwortung")
 * 'eigen'        → „mit eigenen Leuten, keine drei Firmen"
 * 'partner'      → Gewerke laufen über feste Partnerbetriebe, wird benannt
 */
export const GEWERKE_MODUS: 'unbestaetigt' | 'eigen' | 'partner' = 'eigen';

/**
 * Zahlen und Aussagen, die erst nach Freigabe durch den Kunden live gehen.
 * `null` = nicht bestätigt, der zugehörige Textbaustein entfällt komplett.
 */
export const FREIGABEN = {
    /**
     * KI-Assistent unten rechts (aus). Steht der
     * Schalter auf false, rendert das Layout ihn nicht, `/api/chat` antwortet
     * 404, und Datenschutz- und Barrierefreiheitsseite nennen ihn nicht.
     */
    chatbot: false as boolean,
    /** Anzahl der Google-Bewertungen. Ohne Zahl bleibt es bei „5,0 ★ Google". */
    googleBewertungen: null as number | null,
    /** Gründungsjahr für „seit JAHR in Dormagen". */
    gruendungsjahr: 2014 as number | null,
    /** Preisvorteil gegenüber Großanbietern, z. B. { von: 2000, bis: 4000 }. */
    preisvorteil: null as { von: number; bis: number } | null,
    /** Eigene Durchwahl von Daniel Rempe. Ohne Angabe wird die Zentrale genannt. */
    durchwahl: null as string | null,
    /**
     * Finanzierung. Erst mit echten Konditionen des Finanzierungspartners
     * setzen — Werbung mit Raten/Zinsen verlangt nach § 6a PAngV ein
     * repräsentatives Beispiel mit effektivem Jahreszins.
     */
    finanzierung: null as { effektivzins: number; laufzeitJahre: number; hinweis: string } | null,
    /** Richtpreise für Gewerke außerhalb PV (ab-Preise, brutto). */
    abPreisWaermepumpe: null as number | null,
    abPreisKlima: null as number | null,
} as const;

/** Bedingungen der Bestpreis-Garantie — ohne sie geht die Garantie nicht live. */
export const BESTPREIS_GARANTIE = {
    /** Erst auf true setzen, wenn die Bedingungen mit dem Kunden abgestimmt sind. */
    freigegeben: false,
    bedingungen: [
        'Gleiche Anlagenleistung in kWp (± 0,5 kWp)',
        'Gleiche Speicherkapazität in kWh (± 1 kWh)',
        'Vergleichbare Modul- und Wechselrichter-Hersteller (gleiche Produktklasse)',
        'Gleiche Montageart und Dachdurchdringung',
        'Gleicher Garantieumfang auf Produkt und Leistung',
        'Netzanmeldung und Inbetriebnahme im Angebot enthalten',
        'Angebot nicht älter als 4 Wochen, schriftlich und von einem Fachbetrieb',
    ],
} as const;

/** Einzugsgebiet nach PLZ-Präfix. Reihenfolge: längster Treffer gewinnt. */
export const EINZUGSGEBIET: { prefix: string; ort: string; kern: boolean }[] = [
    { prefix: '4153', ort: 'Dormagen', kern: true },
    { prefix: '4154', ort: 'Dormagen', kern: true },
    { prefix: '4146', ort: 'Neuss', kern: true },
    { prefix: '4147', ort: 'Neuss', kern: true },
    { prefix: '4106', ort: 'Grevenbroich', kern: true },
    { prefix: '4051', ort: 'Düsseldorf', kern: true },
    { prefix: '402', ort: 'Düsseldorf', kern: true },
    { prefix: '404', ort: 'Düsseldorf', kern: true },
    { prefix: '405', ort: 'Düsseldorf', kern: true },
    { prefix: '406', ort: 'Düsseldorf', kern: true },
    { prefix: '5066', ort: 'Köln', kern: true },
    { prefix: '5067', ort: 'Köln', kern: true },
    { prefix: '5068', ort: 'Köln', kern: true },
    { prefix: '5069', ort: 'Köln', kern: true },
    { prefix: '507', ort: 'Köln', kern: true },
    { prefix: '508', ort: 'Köln', kern: true },
    { prefix: '509', ort: 'Köln', kern: true },
    { prefix: '510', ort: 'Köln', kern: true },
    { prefix: '511', ort: 'Köln', kern: true },
    { prefix: '4147', ort: 'Kaarst', kern: true },
    { prefix: '4155', ort: 'Rommerskirchen', kern: true },
    { prefix: '4136', ort: 'Monheim am Rhein', kern: true },
    { prefix: '4038', ort: 'Langenfeld', kern: true },
    { prefix: '4176', ort: 'Willich', kern: false },
    { prefix: '4179', ort: 'Meerbusch', kern: false },
    { prefix: '4106', ort: 'Rhein-Kreis Neuss', kern: false },
];
