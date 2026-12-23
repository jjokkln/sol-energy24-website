import type { Metadata } from 'next';
import { ProduktSeite } from '@/components/shared/ProduktSeite';
import { KOMPLETT_PAKETE } from '@/config/site';

export const metadata: Metadata = {
    title: 'Hybrid-Wechselrichter | GoodWe | Sol-Energy24',
    description: 'Hybrid-Wechselrichter von GoodWe im All-in-One-System: Ertrag und Verbrauch per App im Blick.',
};

export default function InverterPage() {
    const paket = KOMPLETT_PAKETE.pakete[0];
    return (
        <ProduktSeite
            name="Wechselrichter"
            href="/produkte/wechselrichter"
            titel="Hybrid-Wechselrichter von GoodWe"
            einleitung="Er macht aus Sonnenstrom Haushaltsstrom und verteilt ihn: ins Haus, in den Speicher oder ins Netz."
            produktbild={{ src: '/new/goodwe-esa-wechselrichter.png', alt: 'GoodWe ESA: Wechselrichter mit rundem Display, darunter zwei Batteriemodule' }}
            daten={[
                { label: 'Bauart', wert: 'Hybrid' },
                { label: 'Wirkungsgrad', wert: 'rund 98 %' },
                { label: 'MPP-Tracker', wert: '3 oder 4' },
                { label: 'Überwachung', wert: 'per App' },
            ]}
            erklaerung={{
                frage: 'Was macht ein Wechselrichter?',
                antwort: 'Solarmodule liefern Gleichstrom, deine Steckdosen brauchen Wechselstrom. Der Wechselrichter übersetzt zwischen beiden und steuert, wohin der Strom fließt. Ohne ihn läuft keine Solaranlage.',
                vorteileTitel: 'Hybrid statt einfacher Wechselrichter',
                vorteile: [
                    { stark: 'Ein Gerät statt zwei:', text: 'Solaranlage und Batterie hängen am selben Wechselrichter.' },
                    { stark: 'Weniger Verluste:', text: 'Solarstrom kann direkt in die Batterie, ohne doppelte Umwandlung.' },
                    { stark: 'Offen für später:', text: 'Ein passender Speicher lässt sich auch nachträglich anschließen.' },
                    { stark: 'Du siehst, was passiert:', text: 'Erzeugung, Verbrauch und Ladestand auf einen Blick.' },
                ],
            }}
            bild={{ src: '/familienhaus.jpg', alt: 'Wohnhaus mit Solarmodulen auf zwei verschieden ausgerichteten Dachflächen' }}
            gruendeTitel="Holt mehr aus jedem Dach"
            gruende={[
                { titel: 'Kommt mit Schatten zurecht', text: 'Mehrere Tracker regeln die Dachflächen getrennt. Ein Schatten bremst so nicht die ganze Anlage.' },
                { titel: 'Alles in der App', text: 'Erzeugung und Verbrauch siehst du jederzeit auf dem Smartphone.' },
                { titel: 'Bereit für den Speicher', text: 'Ein Hybrid-Wechselrichter lädt und entlädt die Batterie gleich mit.' },
            ]}
            angebot={{
                titel: `Im Komplett-Paket ab ${paket.festpreis.toLocaleString('de-DE')} €`,
                text: `Mit ${paket.module} Modulen, ${paket.speicherKwh} kWh Speicher und Montage. Der Wechselrichter gehört zum All-in-One-System von GoodWe.`,
                fussnote: KOMPLETT_PAKETE.fussnote,
            }}
        />
    );
}
