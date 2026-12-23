import type { Metadata } from 'next';
import { AutarkieRechner } from '@/components/gewerke/AutarkieRechner';
import { ProduktSeite } from '@/components/shared/ProduktSeite';
import { GEWERKE_MODUS } from '@/config/site';
import { FOERDERUNG } from '@/lib/energie-check/foerderung';

export const metadata: Metadata = {
    title: 'Wärmepumpe in Dormagen, Neuss & Köln | Sol-Energy24',
    description:
        'Wärmepumpe planen, installieren und fördern lassen, zusammen mit deiner Photovoltaik ausgelegt. Fachbetrieb aus Dormagen für das Rheinland. Mit Überblick, welche Förderung möglich ist.',
};

export default function WaermepumpePage() {
    return (
        <ProduktSeite
            name="Wärmepumpe"
            href="/leistungen/waermepumpe"
            start="waermepumpe"
            titel="Wärmepumpe für dein Zuhause"
            einleitung="Heize mit Wärme aus der Luft statt mit Gas oder Öl. Wir planen sie zusammen mit deinem Solarstrom."
            produktbild={{ src: '/waermepumpe.jpg', alt: 'Außengerät einer Wärmepumpe vor einer weißen Hauswand', foto: true }}
            daten={[
                { label: 'Wärmequelle', wert: 'Außenluft' },
                { label: 'Aus 1 kWh Strom', wert: 'rund 3,4 kWh Wärme' },
                { label: 'Förderung', wert: FOERDERUNG.freigegeben ? `bis zu ${FOERDERUNG.maximalsatz} %` : 'über die BEG' },
                { label: 'Montage', wert: GEWERKE_MODUS === 'eigen' ? 'eigenes Team' : 'aus einer Hand' },
            ]}
            erklaerung={{
                frage: 'Was ist eine Wärmepumpe?',
                antwort: 'Eine Wärmepumpe holt den größten Teil der Wärme aus der Außenluft und hebt sie mit etwas Strom auf Heiztemperatur. Das Prinzip kennst du vom Kühlschrank, nur andersherum. Verbrannt wird dabei nichts.',
                vorteileTitel: 'Wärmepumpe statt Gas oder Öl',
                vorteile: [
                    { stark: 'Weniger zukaufen:', text: 'Rund zwei Drittel der Wärme kommen kostenlos aus der Luft.' },
                    { stark: 'Kein CO₂-Preis auf den Brennstoff:', text: 'Bei Gas und Öl zahlst du ihn mit jeder Lieferung.' },
                    { stark: 'Heizen mit eigenem Strom:', text: 'Mit Solaranlage kommt ein Teil der Wärme vom eigenen Dach.' },
                    { stark: 'Mehr Platz:', text: 'Kein Öltank, kein Gasanschluss, kein Schornstein für die Heizung.' },
                ],
                vergleich: {
                    spalten: ['Wärmepumpe', 'Gas oder Öl'],
                    zeilen: [
                        { thema: 'Woher die Wärme kommt', neu: 'Außenluft und Strom', alt: 'Verbrennung' },
                        { thema: 'Wärme aus 1 kWh Energie', neu: 'rund 3,4 kWh', alt: 'rund 0,9 kWh' },
                        { thema: 'Eigener Solarstrom', neu: 'heizt mit', alt: 'heizt nicht mit' },
                        { thema: 'Schornstein', neu: 'nicht nötig', alt: 'nötig' },
                        ...(FOERDERUNG.freigegeben
                            ? [{ thema: 'Zuschuss über die BEG', neu: `bis zu ${FOERDERUNG.maximalsatz} %`, alt: 'keiner für reine Gas- oder Ölheizungen' }]
                            : []),
                    ],
                },
                fussnote: `Durchschnittswerte. Wie gut eine Wärmepumpe bei dir läuft, hängt vor allem von Dämmung und Vorlauftemperatur ab.${FOERDERUNG.freigegeben ? ` Zuschuss: Stand ${FOERDERUNG.stand}, unverbindlich.` : ''}`,
            }}
            rechner={<AutarkieRechner />}
            bild={{ src: '/zu_hause.jpeg', alt: 'Beleuchtetes Einfamilienhaus mit Solaranlage am Abend, Symbolbild', ki: true }}
            gruendeTitel="Geplant für dein Haus, nicht von der Stange"
            gruende={[
                { titel: 'Erst rechnen, dann anbieten', text: 'Heizlast, Vorlauftemperatur und Heizkörper entscheiden, ob sie sich lohnt. Das prüfen wir, bevor wir eine Zahl nennen.' },
                { titel: 'Förderung von Anfang an dabei', text: 'Den Antrag stellst du selbst. Welche Zuschüsse infrage kommen, besprechen wir vorher mit dir.' },
                { titel: 'Ein Terminplan statt drei', text: 'Wärmepumpe, Solaranlage, Speicher und Wallbox stimmen wir aufeinander ab.' },
            ]}
            angebot={{
                titel: 'Was kostet das bei dir?',
                text: 'Der Energie-Check dauert 2 Minuten. Du siehst dein Ergebnis, bevor du Kontaktdaten hinterlässt.',
                fussnote: 'Angaben zur Förderung sind unverbindlich und keine Zusage. Maßgeblich sind die Bedingungen bei Antragstellung und der Bescheid der Förderstelle.',
            }}
        />
    );
}
