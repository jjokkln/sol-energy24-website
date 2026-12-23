import type { Metadata } from 'next';
import { ProduktSeite } from '@/components/shared/ProduktSeite';
import { GEWERKE_MODUS } from '@/config/site';

export const metadata: Metadata = {
    title: 'Klimaanlage & Klimatechnik in Dormagen, Neuss & Köln | Sol-Energy24',
    description:
        'Klimaanlage planen und installieren lassen, mit eigenem Solarstrom kühlt sie genau dann günstig, wenn die Sonne am stärksten scheint. Fachbetrieb aus Dormagen.',
};

export default function KlimaanlagePage() {
    return (
        <ProduktSeite
            name="Klimaanlage"
            href="/leistungen/klimaanlage"
            start="klima"
            titel="Klimaanlage für dein Zuhause"
            einleitung="Kühle Räume im Sommer, betrieben mit Strom vom eigenen Dach. Sie braucht ihn dann, wenn die Sonne scheint."
            produktbild={{ src: '/hausfreistehend.jpg', alt: 'Wohnhaus mit Solarmodulen auf dem Dach bei Sonnenschein', foto: true }}
            daten={[
                { label: 'Bauart', wert: 'Split oder Multi-Split' },
                { label: 'Räume', wert: 'einer oder mehrere' },
                { label: 'Funktion', wert: 'Kühlen und Heizen' },
                { label: 'Montage', wert: GEWERKE_MODUS === 'eigen' ? 'eigenes Team' : 'aus einer Hand' },
            ]}
            erklaerung={{
                frage: 'Was ist eine Split-Klimaanlage?',
                antwort: 'Sie besteht aus einem Gerät im Raum und einem draußen, verbunden durch eine dünne Leitung. Sie nimmt die Wärme aus dem Zimmer und gibt sie außen ab. Andersherum kann sie auch heizen.',
                vorteileTitel: 'Split-Anlage statt mobilem Klimagerät',
                vorteile: [
                    { stark: 'Fenster bleibt zu:', text: 'Kein Abluftschlauch, durch den warme Luft nachströmt.' },
                    { stark: 'Leiser im Raum:', text: 'Der Kompressor sitzt draußen.' },
                    { stark: 'Weniger Strom für dieselbe Kühlung:', text: 'Die Wärme landet draußen und kommt nicht zurück.' },
                    { stark: 'Trockenere Luft:', text: 'Beim Kühlen sinkt auch die Luftfeuchte.' },
                    { stark: 'Kühlt mit Sonne:', text: 'Gebraucht wird sie meist, wenn dein Dach viel liefert.' },
                ],
            }}
            bild={{ src: '/freiheit_geniessen.jpg', alt: 'Wohnhaus mit Solarmodulen auf dem Dach in der Abenddämmerung' }}
            gruendeTitel="Passend zu Räumen und Dach"
            gruende={[
                { titel: 'Erst die Räume, dann die Technik', text: 'Ausrichtung und Fensterflächen entscheiden, ob ein Gerät reicht oder mehrere sinnvoll sind.' },
                { titel: 'Mit der Solaranlage geplant', text: 'Wir prüfen, ob dein Dach den Strom zum Kühlen liefert, und legen die Anlage danach aus.' },
                { titel: 'Heizt in der Übergangszeit mit', text: 'Ob sich das bei dir lohnt, sagen wir dir ehrlich.' },
            ]}
            angebot={{
                titel: 'Was kostet das bei dir?',
                text: 'Der Energie-Check dauert 2 Minuten. Du siehst dein Ergebnis, bevor du Kontaktdaten hinterlässt.',
            }}
        />
    );
}
