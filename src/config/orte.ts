/**
 * Ortsseiten unter /photovoltaik/[slug]. Auswahl: die
 * größeren Orte im Umkreis von Dormagen.
 *
 * Jede Seite braucht eigenen Text. Nur den Ortsnamen zu tauschen, wertet
 * Google als Doorway-Seite. Deshalb je Ort: eigene Einleitung, eigene Lage,
 * eigene Stadtteile, ein eigener Punkt zum Hausbestand.
 *
 * Nichts erfinden: keine Entfernungen, keine Referenzzahlen,
 * keine kommunalen Förderprogramme, solange der Kunde sie nicht bestätigt hat.
 */
export interface Ort {
    slug: string;
    name: string;
    /** Kreis bzw. kreisfreie Stadt, für den Seitentitel und die Lage. */
    kreis: string;
    einleitung: string;
    lage: { titel: string; text: string };
    haus: { titel: string; text: string };
    stadtteile: string[];
    /** Slugs der Orte, die unten als „auch in der Nähe" verlinkt werden. */
    nachbarn: string[];
}

export const ORTE: Ort[] = [
    {
        slug: 'dormagen',
        name: 'Dormagen',
        kreis: 'Rhein-Kreis Neuss',
        einleitung:
            'Unser Betrieb sitzt in Dormagen. Für dich heißt das: Wir kennen die Dächer hier, wir sind schnell vor Ort, und wenn nach der Inbetriebnahme etwas ist, sitzen wir nicht am anderen Ende des Landes.',
        lage: {
            titel: 'Hier sitzen wir',
            text: 'Planung und Montageteam sind in Dormagen. Den Vor-Ort-Termin legen wir so, dass er in deinen Alltag passt, nicht in unsere Tourenplanung.',
        },
        haus: {
            titel: 'Vom Altbau in Zons bis zum Neubaugebiet',
            text: 'Ältere Einfamilienhäuser, Doppelhaushälften und neue Wohngebiete stehen in Dormagen dicht beieinander. Wir planen die Anlage nach deinem Dach und deinem Verbrauch, nicht nach einem Standardpaket.',
        },
        stadtteile: ['Zons', 'Nievenheim', 'Delhoven', 'Hackenbroich', 'Horrem', 'Rheinfeld', 'Straberg', 'Stürzelberg', 'Delrath', 'Gohr', 'Ückerath', 'Broich'],
        nachbarn: ['neuss', 'rommerskirchen', 'grevenbroich', 'koeln', 'monheim-am-rhein'],
    },
    {
        slug: 'neuss',
        name: 'Neuss',
        kreis: 'Rhein-Kreis Neuss',
        einleitung:
            'Neuss ist unsere direkte Nachbarstadt. Ob Reihenhaus in Norf oder Einfamilienhaus in Holzheim: Wir planen deine Solaranlage, montieren sie mit eigenem Team und bleiben danach erreichbar.',
        lage: {
            titel: 'Gleich nebenan',
            text: 'Neuss grenzt an Dormagen. Für den Vor-Ort-Termin brauchen wir keinen Anfahrtstag, und bei Fragen nach der Montage ist jemand schnell bei dir.',
        },
        haus: {
            titel: 'Reihenhaus, Doppelhaus, Einfamilienhaus',
            text: 'In vielen Neusser Stadtteilen ist die Dachfläche begrenzt. Dann zählt die Planung doppelt: Modulbelegung, Ausrichtung und ein Speicher, der zu deinem Verbrauch passt, statt einer Anlage auf Maximalgröße.',
        },
        stadtteile: ['Norf', 'Rosellen', 'Uedesheim', 'Grimlinghausen', 'Holzheim', 'Reuschenberg', 'Weckhoven', 'Furth', 'Gnadental', 'Erfttal'],
        nachbarn: ['dormagen', 'kaarst', 'meerbusch', 'grevenbroich', 'duesseldorf'],
    },
    {
        slug: 'koeln',
        name: 'Köln',
        kreis: 'Stadt Köln',
        einleitung:
            'Vom Kölner Norden bis in die Innenstadtviertel: Wir planen und montieren Solaranlagen für Häuser in Köln, mit Speicher, Wallbox und Wärmepumpe aus einer Hand, wenn du willst.',
        lage: {
            titel: 'Der Kölner Norden liegt vor unserer Tür',
            text: 'Worringen, Chorweiler und Fühlingen grenzen an Dormagen. Aber auch weiter im Stadtgebiet sind wir für dich da, mit demselben Team vom ersten Termin bis zur Inbetriebnahme.',
        },
        haus: {
            titel: 'Wenig Dach, viel Verbrauch',
            text: 'In Köln sind Reihenhäuser und Doppelhaushälften typisch, das Dach ist oft kleiner als der Wunsch. Wir rechnen ehrlich, wie viel Eigenverbrauch dein Dach schafft, und ob sich ein Speicher dafür lohnt.',
        },
        stadtteile: ['Worringen', 'Roggendorf/Thenhoven', 'Blumenberg', 'Chorweiler', 'Fühlingen', 'Merkenich', 'Esch/Auweiler', 'Pesch', 'Longerich'],
        nachbarn: ['dormagen', 'pulheim', 'leverkusen', 'monheim-am-rhein'],
    },
    {
        slug: 'duesseldorf',
        name: 'Düsseldorf',
        kreis: 'Stadt Düsseldorf',
        einleitung:
            'Eine Solaranlage für dein Haus in Düsseldorf, geplant für dein Dach und deinen Verbrauch. Wir kommen aus Dormagen, also direkt von der anderen Rheinseite, nicht aus einem Callcenter.',
        lage: {
            titel: 'Gegenüber am Rhein',
            text: 'Der Düsseldorfer Süden mit Benrath, Urdenbach und Garath liegt Dormagen direkt gegenüber. Wir sind aber im ganzen Stadtgebiet für dich unterwegs.',
        },
        haus: {
            titel: 'Für Eigentümer, die rechnen',
            text: 'Strom ist in der Stadt nicht billiger als auf dem Land. Wir zeigen dir vorab im Energie-Check, was deine Anlage erzeugt und was sie dir spart. Erst danach sprechen wir über ein Angebot.',
        },
        stadtteile: ['Benrath', 'Urdenbach', 'Garath', 'Hellerhof', 'Hassels', 'Reisholz', 'Holthausen', 'Himmelgeist', 'Wersten', 'Itter'],
        nachbarn: ['neuss', 'meerbusch', 'monheim-am-rhein', 'langenfeld'],
    },
    {
        slug: 'leverkusen',
        name: 'Leverkusen',
        kreis: 'Stadt Leverkusen',
        einleitung:
            'Photovoltaik für dein Haus in Leverkusen: Planung, Montage und Inbetriebnahme aus einer Hand. Auf Wunsch rechnen wir Speicher, Wallbox und Wärmepumpe gleich mit.',
        lage: {
            titel: 'Auf der anderen Rheinseite',
            text: 'Von Dormagen aus sind wir schnell in Leverkusen, von Hitdorf bis Schlebusch. Du hast einen festen Ansprechpartner, der dein Projekt von Anfang bis Ende begleitet.',
        },
        haus: {
            titel: 'Ein Plan für das ganze Haus',
            text: 'Wer die Heizung in den nächsten Jahren ersetzen will, sollte die Solaranlage nicht ohne die Wärmepumpe planen. Wir legen beides zusammen aus, damit das Dach später nicht zu klein ist.',
        },
        stadtteile: ['Hitdorf', 'Rheindorf', 'Opladen', 'Wiesdorf', 'Schlebusch', 'Quettingen', 'Bergisch Neukirchen', 'Lützenkirchen', 'Bürrig', 'Manfort'],
        nachbarn: ['langenfeld', 'monheim-am-rhein', 'koeln'],
    },
    {
        slug: 'grevenbroich',
        name: 'Grevenbroich',
        kreis: 'Rhein-Kreis Neuss',
        einleitung:
            'Grevenbroich ist unser Nachbar im Rhein-Kreis Neuss. Wir planen deine Solaranlage für dein Dach und montieren sie mit eigenem Team.',
        lage: {
            titel: 'Nachbar im Rhein-Kreis',
            text: 'Grevenbroich grenzt an Dormagen. Vor-Ort-Termine in Kapellen, Wevelinghoven oder Gustorf legen wir kurzfristig.',
        },
        haus: {
            titel: 'Viel Dach, viel Potenzial',
            text: 'Freistehende Einfamilienhäuser mit großen Dachflächen sind in Grevenbroich keine Seltenheit. Dann lohnt sich der Blick aufs Ganze: Speicher, Wallbox und Wärmepumpe, damit der Strom im Haus bleibt.',
        },
        stadtteile: ['Kapellen', 'Wevelinghoven', 'Gustorf', 'Gindorf', 'Elsen', 'Orken', 'Noithausen', 'Neuenhausen', 'Hemmerden', 'Neukirchen'],
        nachbarn: ['rommerskirchen', 'dormagen', 'neuss', 'korschenbroich'],
    },
    {
        slug: 'langenfeld',
        name: 'Langenfeld',
        kreis: 'Kreis Mettmann',
        einleitung:
            'Eine Solaranlage für dein Haus in Langenfeld, ehrlich gerechnet und mit festem Preis. Wir sind ein Fachbetrieb aus Dormagen und kommen mit eigenem Team zu dir.',
        lage: {
            titel: 'Gleich über den Rhein',
            text: 'Langenfeld liegt auf der rechten Rheinseite, nicht weit von uns. Ob Richrath, Reusrath oder Immigrath: Der Vor-Ort-Termin ist schnell gemacht.',
        },
        haus: {
            titel: 'Für Einfamilien- und Doppelhäuser',
            text: 'Viele Häuser in Langenfeld haben genug Dach für eine Anlage, die einen großen Teil des Jahresverbrauchs deckt. Wie viel genau, zeigt dir der Energie-Check in zwei Minuten.',
        },
        stadtteile: ['Richrath', 'Reusrath', 'Immigrath', 'Wiescheid', 'Berghausen'],
        nachbarn: ['monheim-am-rhein', 'leverkusen', 'duesseldorf'],
    },
    {
        slug: 'meerbusch',
        name: 'Meerbusch',
        kreis: 'Rhein-Kreis Neuss',
        einleitung:
            'Photovoltaik für dein Haus in Meerbusch: von der Planung über die Montage bis zur Inbetriebnahme. Ein Ansprechpartner, ein Festpreis.',
        lage: {
            titel: 'Im Rhein-Kreis Neuss',
            text: 'Meerbusch gehört wie Dormagen zum Rhein-Kreis Neuss. Wir kommen nach Büderich, Osterath und Lank-Latum mit demselben Team, das auch die Planung macht.',
        },
        haus: {
            titel: 'Optik zählt mit',
            text: 'Wer Wert auf das Erscheinungsbild des Hauses legt, bekommt bei uns vollschwarze Module und eine saubere Leitungsführung. Das besprechen wir vor dem Angebot, nicht nach der Montage.',
        },
        stadtteile: ['Büderich', 'Osterath', 'Lank-Latum', 'Strümp', 'Bösinghoven', 'Nierst', 'Ilverich'],
        nachbarn: ['kaarst', 'neuss', 'duesseldorf'],
    },
    {
        slug: 'pulheim',
        name: 'Pulheim',
        kreis: 'Rhein-Erft-Kreis',
        einleitung:
            'Pulheim ist unser Nachbar im Süden. Wir planen deine Solaranlage für dein Dach, montieren sie mit eigenem Team und nehmen sie in Betrieb.',
        lage: {
            titel: 'Direkt an der Stadtgrenze',
            text: 'Pulheim grenzt an Dormagen. Ob Stommeln, Sinnersdorf oder Brauweiler: Wir sind schnell vor Ort und bleiben nach der Inbetriebnahme erreichbar.',
        },
        haus: {
            titel: 'Neubau und Bestand',
            text: 'Beim Neubau planen wir die Anlage am besten früh mit, beim Bestandshaus prüfen wir Dach und Zählerschrank vorab. In beiden Fällen bekommst du einen Festpreis statt einer Schätzung.',
        },
        stadtteile: ['Stommeln', 'Sinnersdorf', 'Brauweiler', 'Dansweiler', 'Geyen', 'Sinthern'],
        nachbarn: ['dormagen', 'koeln', 'rommerskirchen'],
    },
    {
        slug: 'kaarst',
        name: 'Kaarst',
        kreis: 'Rhein-Kreis Neuss',
        einleitung:
            'Eine Solaranlage für dein Haus in Kaarst, geplant und montiert vom Fachbetrieb aus dem Rhein-Kreis Neuss. Mit Speicher und Wallbox, wenn es zu dir passt.',
        lage: {
            titel: 'Im Rhein-Kreis Neuss',
            text: 'Kaarst liegt im selben Kreis wie Dormagen. Termine in Büttgen, Vorst oder Holzbüttgen sind für uns kein Umweg.',
        },
        haus: {
            titel: 'Familienhaus mit E-Auto',
            text: 'Wer tagsüber pendelt und abends lädt, braucht eine andere Anlage als jemand, der im Homeoffice sitzt. Wir planen Speicher und Wallbox nach deinem Alltag, nicht nach Datenblatt.',
        },
        stadtteile: ['Büttgen', 'Vorst', 'Holzbüttgen', 'Driesch'],
        nachbarn: ['neuss', 'meerbusch', 'korschenbroich'],
    },
    {
        slug: 'monheim-am-rhein',
        name: 'Monheim am Rhein',
        kreis: 'Kreis Mettmann',
        einleitung:
            'Photovoltaik für dein Haus in Monheim am Rhein. Wir sitzen auf der anderen Rheinseite in Dormagen und kommen mit eigenem Team zu dir.',
        lage: {
            titel: 'Nachbarn über den Rhein',
            text: 'Monheim und Dormagen teilen sich den Rhein als Grenze. Ob Baumberg oder Monheim-Mitte: Du hast einen Ansprechpartner von der Planung bis zur Inbetriebnahme.',
        },
        haus: {
            titel: 'Erst rechnen, dann bauen',
            text: 'Wie viel deine Anlage erzeugt und was sie dir spart, siehst du im Energie-Check, bevor du Kontaktdaten hinterlässt. Danach kommen wir zur Besichtigung und nennen dir einen Festpreis.',
        },
        stadtteile: ['Baumberg', 'Monheim-Mitte'],
        nachbarn: ['langenfeld', 'leverkusen', 'duesseldorf', 'dormagen'],
    },
    {
        slug: 'korschenbroich',
        name: 'Korschenbroich',
        kreis: 'Rhein-Kreis Neuss',
        einleitung:
            'Eine Solaranlage für dein Haus in Korschenbroich, vom Fachbetrieb aus dem Rhein-Kreis Neuss. Planung, Montage und Inbetriebnahme bekommst du aus einer Hand.',
        lage: {
            titel: 'Im Rhein-Kreis Neuss',
            text: 'Korschenbroich gehört wie Dormagen zum Rhein-Kreis Neuss. Wir kommen nach Kleinenbroich, Glehn oder Liedberg mit demselben Team, das auch plant.',
        },
        haus: {
            titel: 'Wenn die Heizung als Nächstes dran ist',
            text: 'Viele Eigentümer planen nach der Solaranlage die Wärmepumpe. Wer beides gleich zusammen auslegt, verschenkt keinen Platz auf dem Dach und keinen Strom im Winter.',
        },
        stadtteile: ['Kleinenbroich', 'Glehn', 'Liedberg', 'Pesch', 'Herrenshoff'],
        nachbarn: ['kaarst', 'neuss', 'grevenbroich'],
    },
    {
        slug: 'rommerskirchen',
        name: 'Rommerskirchen',
        kreis: 'Rhein-Kreis Neuss',
        einleitung:
            'Rommerskirchen ist unser Nachbar im Westen. Wir planen deine Solaranlage, montieren mit eigenem Team und sind nach der Inbetriebnahme schnell wieder da, wenn du uns brauchst.',
        lage: {
            titel: 'Direkt nebenan',
            text: 'Rommerskirchen grenzt an Dormagen. Ob Eckum, Gill oder Nettesheim: Den Vor-Ort-Termin machen wir kurzfristig.',
        },
        haus: {
            titel: 'Große Dächer, eigener Strom',
            text: 'Auf dem Land sind die Dächer oft groß und der Verbrauch hoch, mit Garage, Werkstatt oder E-Auto. Wir legen die Anlage so aus, dass möglichst viel Strom im Haus bleibt.',
        },
        stadtteile: ['Eckum', 'Gill', 'Nettesheim', 'Butzheim', 'Frixheim', 'Hoeningen', 'Sinsteden', 'Vanikum', 'Widdeshoven', 'Oekoven'],
        nachbarn: ['dormagen', 'grevenbroich', 'pulheim'],
    },
];

export function ortNachSlug(slug: string): Ort | undefined {
    return ORTE.find((o) => o.slug === slug);
}
