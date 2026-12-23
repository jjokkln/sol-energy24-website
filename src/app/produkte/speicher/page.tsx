import type { Metadata } from 'next';
import { ProduktSeite } from '@/components/shared/ProduktSeite';
import { KOMPLETT_PAKETE } from '@/config/site';

export const metadata: Metadata = {
    title: 'Intelligente Stromspeicher | GoodWe | Sol-Energy24',
    description: 'GoodWe Stromspeicher als All-in-One-System: Solarstrom speichern und nachts nutzen, Größe passend zu deinem Verbrauch.',
};

export default function StoragePage() {
    const paket = KOMPLETT_PAKETE.pakete[0];
    return (
        <ProduktSeite
            name="Stromspeicher"
            href="/produkte/speicher"
            titel="Stromspeicher von GoodWe"
            einleitung="Tagsüber Sonne sammeln, abends den eigenen Strom nutzen. Die Größe planen wir nach deinem Verbrauch."
            produktbild={{ src: '/new/goodwe-esa-speicher.png', alt: 'GoodWe ESA: Speicher mit mehreren gestapelten Batteriemodulen und rundem Display' }}
            daten={[
                { label: 'Kapazität', wert: '8 bis 24 kWh' },
                { label: 'Technik', wert: 'LFP-Zellen' },
                { label: 'Notstrom', wert: 'möglich' },
                { label: 'Garantie', wert: '10 Jahre' },
            ]}
            erklaerung={{
                frage: 'Was macht ein Stromspeicher?',
                antwort: 'Mittags liefert dein Dach am meisten Strom, gebraucht wird er oft erst abends. Der Speicher ist eine große Batterie im Haus. Er nimmt den Überschuss auf und gibt ihn ab, wenn die Sonne weg ist.',
                vorteileTitel: 'Mit Speicher statt ohne',
                vorteile: [
                    { stark: 'Mehr eigener Strom:', text: 'Als Richtwert deckst du rund 70 % deines Haushaltsstroms selbst, ohne Speicher rund 30 %.' },
                    { stark: 'Abends und nachts versorgt:', text: 'Kochen, Licht und Fernseher laufen mit Sonne vom Mittag.' },
                    { stark: 'Weniger verschenken:', text: 'Überschuss bleibt im Haus, statt für wenig Geld ins Netz zu gehen.' },
                    { stark: 'Läuft von allein:', text: 'Laden und Entladen regelt die Anlage selbst.' },
                ],
            }}
            bild={{ src: '/freiheit_geniessen.jpg', alt: 'Wohnhaus mit Solarmodulen auf dem Dach in der Abenddämmerung' }}
            gruendeTitel="Dein Solarstrom, auch nach Sonnenuntergang"
            gruende={[
                { titel: 'Passend ausgelegt', text: 'Zu groß kostet unnötig Geld, zu klein ist abends leer. Wir rechnen mit deinem Verbrauch.' },
                { titel: 'Später erweiterbar', text: 'Der Speicher ist modular aufgebaut und kann mit deinem Bedarf wachsen.' },
                { titel: 'Strom bei Netzausfall', text: 'Ob und wie das bei deiner Anlage geht, besprechen wir vorab mit dir.' },
            ]}
            angebot={{
                titel: `Ab ${paket.festpreis.toLocaleString('de-DE')} € mit Modulen und Montage`,
                text: `Das kleinste Komplett-Paket: ${paket.speicherKwh} kWh Speicher und ${paket.module} Module mit zusammen ${paket.kwp.toLocaleString('de-DE')} kWp.`,
                fussnote: KOMPLETT_PAKETE.fussnote,
            }}
        />
    );
}
