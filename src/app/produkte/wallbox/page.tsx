import type { Metadata } from 'next';
import { ProduktSeite } from '@/components/shared/ProduktSeite';

export const metadata: Metadata = {
    title: 'Smarte Wallbox & Ladestation | Sol-Energy24',
    description: 'Wallbox für dein E-Auto – 11 kW oder 22 kW, Überschussladen mit PV-Anlage, RFID/App-Steuerung. Installation aus einer Hand.',
};

export default function WallboxPage() {
    return (
        <ProduktSeite
            name="Wallbox"
            href="/produkte/wallbox"
            titel="Wallbox für dein Elektroauto"
            einleitung="Lade zu Hause mit eigenem Sonnenstrom. Wir installieren die Wallbox zusammen mit deiner Solaranlage."
            produktbild={{ src: '/charger_outdoor.jpg', alt: 'Wallbox mit Ladekabel an einer Backsteinwand', foto: true }}
            daten={[
                { label: 'Ladeleistung', wert: '11 oder 22 kW' },
                { label: 'Stecker', wert: 'Typ 2' },
                { label: 'Freischalten', wert: 'RFID oder App' },
                { label: 'Montage', wert: 'Wand oder Standfuß' },
            ]}
            mehrDaten={[
                { label: 'Phasen', wert: '3-phasig' },
                { label: 'Kabel', wert: 'fest, 5 oder 7 m' },
                { label: 'Plug & Charge', wert: 'ja' },
                { label: 'Verbindung', wert: 'WLAN, Ethernet, 4G' },
                { label: 'Schutzart', wert: 'IP54 / IP65' },
                { label: 'Betriebstemperatur', wert: '−30 bis +50 °C' },
                { label: 'Statusanzeige', wert: 'LED-Ring oder Display' },
                { label: 'MID-Zähler', wert: 'optional' },
            ]}
            erklaerung={{
                frage: 'Was ist eine Wallbox?',
                antwort: 'Eine Wallbox ist die Ladestation für dein Elektroauto zu Hause. Sie hängt an einer eigenen Leitung und ist dafür gebaut, stundenlang hohe Leistung zu liefern. Eine normale Steckdose ist das nicht.',
                vorteileTitel: 'Wallbox statt Steckdose',
                vorteile: [
                    { stark: 'Rund fünfmal so schnell:', text: '11 kW statt etwa 2,3 kW an der Haushaltssteckdose.' },
                    { stark: 'Sicherer:', text: 'Eigene Leitung und eigener Schutz statt Dauerlast auf der Steckdose.' },
                    { stark: 'Mit Sonne laden:', text: 'Überschuss vom Dach geht ins Auto statt ins Netz.' },
                    { stark: 'Bequem:', text: 'Zu Hause einstecken, morgens geladen losfahren.' },
                ],
            }}
            bild={{ src: '/charger_dark.jpg', alt: 'Zwei Wallboxen mit Ladekabel vor dunklem Hintergrund' }}
            gruendeTitel="Tanken, während die Sonne scheint"
            gruende={[
                { titel: 'Lädt mit Überschuss', text: 'Die Wallbox spricht mit deiner Solaranlage und lädt, wenn Sonnenstrom übrig ist.' },
                { titel: 'Schneller als die Steckdose', text: 'Mit 11 oder 22 kW statt über die Haushaltssteckdose.' },
                { titel: 'Nur für dich', text: 'Freigeschaltet wird per Karte oder App.' },
            ]}
            angebot={{
                titel: 'Gleich mit der Solaranlage planen',
                text: 'Wir installieren deine Wallbox mit, alles aus einer Hand.',
                fussnote: 'Für Wallboxen gelten 19 % Mehrwertsteuer. Der Nullsteuersatz nach § 12 Abs. 3 UStG gilt für private PV-Anlagen und Speicher.',
            }}
        />
    );
}
