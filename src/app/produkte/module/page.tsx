import type { Metadata } from 'next';
import { ProduktSeite } from '@/components/shared/ProduktSeite';
import { KOMPLETT_PAKETE } from '@/config/site';

export const metadata: Metadata = {
    title: 'Hochleistungs-Solarmodule | AIKO | Sol-Energy24',
    description: 'Glas-Glas-Solarmodule von AIKO mit 480 W im All-Black-Design, montiert von Sol-Energy24 aus Dormagen.',
};

export default function ModulesPage() {
    const paket = KOMPLETT_PAKETE.pakete[0];
    return (
        <ProduktSeite
            name="Solarmodule"
            href="/produkte/module"
            titel="Schwarze Solarmodule von AIKO"
            einleitung="Glas auf beiden Seiten, 480 Watt je Modul. Geplant und montiert von unserem eigenen Team aus Dormagen."
            produktbild={{ src: '/new/AIKO-FULL-BLACK.jpg', alt: 'Schwarzes Solarmodul von AIKO, schräg von vorn' }}
            daten={[
                { label: 'Leistung', wert: `${KOMPLETT_PAKETE.modulWatt} Watt` },
                { label: 'Wirkungsgrad', wert: '23,6 %' },
                { label: 'Aufbau', wert: 'Glas-Glas' },
                { label: 'Garantie', wert: '25 Jahre' },
            ]}
            erklaerung={{
                frage: 'Was ist ein Solarmodul?',
                antwort: 'Ein Solarmodul macht aus Sonnenlicht Strom, ganz ohne bewegliche Teile. Den Strom nutzt du zuerst selbst. Was übrig bleibt, geht in den Speicher oder ins Netz.',
                vorteileTitel: 'Das bringt dir eigener Solarstrom',
                vorteile: [
                    { stark: 'Weniger Strom zukaufen:', text: 'Jede Kilowattstunde vom Dach musst du nicht bezahlen.' },
                    { stark: 'Weniger abhängig von Preisen:', text: 'Steigt der Strompreis, trifft dich das nur noch zum Teil.' },
                    { stark: 'Wenig Aufwand:', text: 'Keine beweglichen Teile, kein Brennstoff, kein Lärm.' },
                    { stark: '0 % Mehrwertsteuer', text: 'auf private PV-Anlagen (§ 12 Abs. 3 UStG).' },
                    { stark: 'Basis für mehr:', text: 'Speicher, Wallbox und Wärmepumpe nutzen denselben Strom.' },
                ],
            }}
            bild={{ src: '/new/full_black.png', alt: 'Schwarze Solarmodule auf einem Hausdach, Symbolbild', ki: true }}
            gruendeTitel="Ruhig auf dem Dach, stark im Ertrag"
            gruende={[
                { titel: 'Durchgehend schwarz', text: 'Keine silbernen Linien, kein blauer Schimmer. Das Dach wirkt wie eine ruhige Fläche.' },
                { titel: 'Glas statt Folie', text: 'Auch die Rückseite ist aus Glas. Das schützt die Zellen besser vor Wind und Wetter.' },
                { titel: 'Auch an trüben Tagen', text: 'Die Module liefern auch bei schwachem Licht noch Strom.' },
            ]}
            angebot={{
                titel: `Ab ${paket.festpreis.toLocaleString('de-DE')} € mit Speicher und Montage`,
                text: `Das kleinste Komplett-Paket: ${paket.module} Module mit zusammen ${paket.kwp.toLocaleString('de-DE')} kWp und ${paket.speicherKwh} kWh Speicher.`,
                fussnote: KOMPLETT_PAKETE.fussnote,
            }}
        />
    );
}
