import type { Metadata } from 'next';
import { GewerkSeite } from '@/components/gewerke/GewerkSeite';
import { FOERDERUNG } from '@/lib/energie-check/foerderung';

export const metadata: Metadata = {
    title: 'Wärmepumpe in Dormagen, Neuss & Köln | Sol-Energy24',
    description:
        'Wärmepumpe planen, installieren und fördern lassen — zusammen mit deiner Photovoltaik ausgelegt. Fachbetrieb aus Dormagen für das Rheinland. Mit Überblick, welche Förderung möglich ist.',
};

export default function WaermepumpePage() {
    return (
        <GewerkSeite
            eyebrow="Heizung ersetzen"
            titel="Wärmepumpe — geplant zusammen mit deinem Strom, nicht getrennt davon"
            einleitung="Eine Wärmepumpe heizt mit Strom. Wie günstig sie läuft, entscheidet sich deshalb nicht an der Anlage allein, sondern daran, wie viel von diesem Strom vom eigenen Dach kommt. Genau deshalb rechnen wir beides zusammen."
            startParameter="waermepumpe"
            ctaText="Wärmepumpe berechnen"
            bild={{ src: '/zu_hause.jpeg', alt: 'Einfamilienhaus mit Solaranlage am Abend, Symbolbild' }}
            punkte={[
                {
                    titel: 'Erst die Auslegung, dann das Angebot',
                    text: 'Heizlast, Vorlauftemperatur und Heizflächen entscheiden darüber, ob eine Wärmepumpe wirtschaftlich läuft. Wir sehen uns das an, bevor wir eine Zahl nennen.',
                },
                {
                    titel: 'Förderung von Anfang an mitgedacht',
                    text: `Eine neue Wärmepumpe wird über die BEG bezuschusst. Den Antrag stellst du selbst${FOERDERUNG.freigegeben ? ` — aktuell sind bis zu ${FOERDERUNG.maximalsatz} % Zuschuss möglich (Stand ${FOERDERUNG.stand}, unverbindlich).` : '. Wie hoch dein Zuschuss ausfällt, hängt an deiner alten Heizung und deinem Haushalt — das rechnen wir dir im Angebot konkret aus.'}`,
                },
                {
                    titel: 'Ein Termin statt drei',
                    text: 'Wärmepumpe, Photovoltaik, Speicher und Wallbox stimmen wir aufeinander ab. Du bekommst einen Terminplan, keine drei.',
                },
                {
                    titel: 'Aus dem Rheinland, nicht aus dem Callcenter',
                    text: 'Dormagen, Neuss, Düsseldorf, Köln und Umgebung. Wenn nach der Inbetriebnahme etwas ist, erreichst du dieselben Leute wie vorher.',
                },
            ]}
            zusammenspiel={{
                titel: 'Warum Wärmepumpe und Photovoltaik zusammengehören',
                text: 'Eine Wärmepumpe hebt deinen Stromverbrauch spürbar an. Kommt dieser Strom vom eigenen Dach, sinken die Heizkosten deutlich stärker, als wenn du ihn zukaufst — und deine PV-Anlage wird gleichzeitig besser ausgelastet, weil im Winter Verbrauch dazukommt.',
            }}
            hinweis={
                <p>
                    Angaben zu Förderprogrammen sind unverbindlich und keine Zusage. Maßgeblich sind
                    die zum Zeitpunkt der Antragstellung geltenden Bedingungen und der Bescheid der
                    Förderstelle.
                </p>
            }
        />
    );
}
