import type { Metadata } from 'next';
import { GewerkSeite } from '@/components/gewerke/GewerkSeite';

export const metadata: Metadata = {
    title: 'Klimaanlage & Klimatechnik in Dormagen, Neuss & Köln | Sol-Energy24',
    description:
        'Klimaanlage planen und installieren lassen — mit eigenem Solarstrom kühlt sie genau dann günstig, wenn die Sonne am stärksten scheint. Fachbetrieb aus Dormagen.',
};

export default function KlimaanlagePage() {
    return (
        <GewerkSeite
            eyebrow="Wohnkomfort im Sommer"
            titel="Klimatechnik — die günstigste Kühlung ist die aus dem eigenen Dach"
            einleitung="Eine Klimaanlage braucht dann am meisten Strom, wenn die Sonne am stärksten scheint. Das ist der seltene Fall, in dem Verbrauch und Erzeugung fast deckungsgleich sind — deshalb lohnt sie sich mit Photovoltaik deutlich mehr als ohne."
            startParameter="klima"
            ctaText="Klimaanlage berechnen"
            bild={{ src: '/freiheit_geniessen.jpg', alt: 'Wohnhaus mit Solarmodulen auf dem Dach in der Abenddämmerung' }}
            punkte={[
                {
                    titel: 'Erst die Räume, dann die Technik',
                    text: 'Wie viele Räume, welche Ausrichtung, welche Fensterflächen — davon hängt ab, ob ein Split-Gerät reicht oder eine Multi-Split-Anlage sinnvoll ist.',
                },
                {
                    titel: 'Heizen kann sie auch',
                    text: 'Moderne Split-Geräte arbeiten als Luft-Luft-Wärmepumpe und heizen in der Übergangszeit mit. Ob das in deinem Fall etwas bringt, sagen wir dir ehrlich.',
                },
                {
                    titel: 'Mit deiner PV-Anlage gedacht',
                    text: 'Wir prüfen, ob deine vorhandene oder geplante Anlage die Kühllast trägt — und legen sie gegebenenfalls entsprechend aus.',
                },
                {
                    titel: 'Ein Ansprechpartner',
                    text: 'Angebot, Termin und Inbetriebnahme laufen über eine Stelle. Kein Hin und Her zwischen Elektriker und Kältetechnik.',
                },
            ]}
            zusammenspiel={{
                titel: 'Warum Klima und Photovoltaik zusammengehören',
                text: 'Kühlbedarf und Solarertrag haben denselben Tagesverlauf und dieselbe Jahreszeit. Was die Klimaanlage mittags zieht, liefert das Dach im selben Moment — statt teuer zugekauft zu werden.',
            }}
        />
    );
}
