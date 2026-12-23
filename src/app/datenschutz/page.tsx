import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { FREIGABEN, HOSTER, SITE } from '@/config/site';
import { mailAnbieter } from '@/lib/mail/umgebung';
import { meistertaskEingerichtet } from '@/lib/meistertask/umgebung';

export const metadata: Metadata = {
    title: 'Datenschutzerklärung | Sol-Energy24',
    description: 'Datenschutzerklärung der Sol-Energy24 – welche Daten diese Website verarbeitet, bei welchen Diensten und mit welchen Rechten für dich.',
};

// Jede Überschrift nennt einen Dienst, der wirklich läuft. Kommt ein Dienst
// hinzu oder fällt weg, ändert sich dieser Text im selben Schritt.
//
// Der Mailanbieter (Google oder Resend) steht nur hier, wenn der Versand eingerichtet ist
// (`mailAnbieter()`, Umgebung SMTP_PASSWORT bzw. RESEND_API_KEY + MAIL_ABSENDER, ausgewertet
// beim Bauen). Ohne die Variablen läuft kein Dienst und die Erklärung nennt
// keinen. Wer sie setzt, baut neu, damit Seite und Versand
// denselben Stand haben.

function Abschnitt({ titel, children }: { titel: string; children: ReactNode }) {
    return (
        <section>
            <h2 className="text-xl font-semibold text-black mb-3">{titel}</h2>
            <div className="space-y-2">{children}</div>
        </section>
    );
}

function Unter({ children }: { children: ReactNode }) {
    return <h3 className="text-lg font-medium text-black mb-2 mt-6">{children}</h3>;
}

function Verweis({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} className="text-sky-700 hover:underline break-words" target="_blank" rel="noopener noreferrer">
            {children}
        </a>
    );
}

export default function DatenschutzPage() {
    const mail = mailAnbieter();
    const hoster = HOSTER as { name: string; anschrift: string; serverstandort: string } | null;
    // Wie Resend: MeisterTask steht nur hier, wenn die Anbindung eingerichtet ist
    // (MEISTERTASK_TOKEN + MEISTERTASK_SECTION_ID, beim Bauen ausgewertet).
    const aufgaben = meistertaskEingerichtet();
    // Der Chat-Abschnitt (6) steht nur drin, wenn der Assistent läuft; die
    // Abschnitte danach rücken dann um eins auf.
    const chat = FREIGABEN.chatbot;
    const nr = (n: number) => (chat || n < 6 ? n : n - 1);
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-28 pb-20">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h1 className="text-4xl font-bold text-black mb-4">Datenschutz­erklärung</h1>
                    <p className="text-sm text-black mb-10">Stand: Dezember 2026</p>

                    <div className="space-y-8 text-black leading-relaxed">

                        <Abschnitt titel="1. Wer ist verantwortlich?">
                            <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
                            <p>
                                SOL-Energy24, Inhaber Daniel Rempe<br />
                                {SITE.strasse}<br />
                                {SITE.plz} {SITE.ort}
                            </p>
                            <p>
                                Telefon: +49 (0) 2133 / 8688820<br />
                                E-Mail: <a href="mailto:info@sol-energy24.de" className="text-sky-700 hover:underline">info@sol-energy24.de</a>
                            </p>
                            <p>Für alle Fragen zum Datenschutz und zu deinen Rechten erreichst du uns unter diesen Kontaktdaten.</p>
                        </Abschnitt>

                        <Abschnitt titel="2. Auf einen Blick">
                            <p>Diese Website setzt folgende Dienste ein. Jeder ist unten einzeln beschrieben:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li><strong>{hoster?.name ?? 'Hosting-Dienstleister'}</strong>: Hosting der Website</li>
                                {mail && <li><strong>{{ google: 'Google Workspace', postfach: 'Mittwald und Google Workspace', resend: 'Resend' }[mail]}</strong>: Versand der E-Mails zu deiner Anfrage (Benachrichtigung an uns, Bestätigung an dich)</li>}
                                {aufgaben && <li><strong>MeisterTask</strong>: Aufgabenverwaltung, in der wir deine Anfrage bearbeiten</li>}
                                {chat && <li><strong>Anthropic</strong>: KI-Assistent im Chatfenster, nur wenn du ihn benutzt</li>}
                            </ul>
                            <p>Schriften sind lokal eingebunden, beim Seitenaufruf wird keine Verbindung zu Google Fonts aufgebaut. Soziale Netzwerke oder Videos von Dritten sind nicht eingebettet.</p>
                        </Abschnitt>

                        <Abschnitt titel="3. Hosting und Server-Logfiles">
                            {hoster ? (
                                <p>Die Website wird bei {hoster.name}, {hoster.anschrift}, gehostet. Serverstandort: {hoster.serverstandort}. Der Anbieter verarbeitet die Daten in unserem Auftrag; mit ihm gilt ein Vertrag über Auftragsverarbeitung (Art. 28 DSGVO).</p>
                            ) : (
                                <p>Die Website läuft auf einem Server bei einem Hosting-Dienstleister.</p>
                            )}
                            <p>Beim Aufruf jeder Seite verarbeitet der Server technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse, Referrer, Browser und Betriebssystem. Das ist nötig, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO). Die Logfiles werden nach kurzer Zeit automatisch gelöscht.</p>
                            <p>Beim Absenden der Formulare{chat ? ' und bei Fragen an den Chat' : ''} zählt der Server, wie viele Anfragen in den letzten zehn Minuten von deinem Anschluss kamen, um Missbrauch abzuwehren. Deine IP-Adresse steht dafür nur im Arbeitsspeicher und wird nicht dauerhaft gespeichert. Rechtsgrundlage ist unser berechtigtes Interesse am Schutz vor Missbrauch (Art. 6 Abs. 1 lit. f DSGVO).</p>
                        </Abschnitt>

                        <Abschnitt titel="4. Zwischenspeicher für Anfragen">
                            <p>Diese Website hat keine Datenbank. Damit keine Anfrage verloren geht, legt unser Server deine Angaben und ein hochgeladenes Angebot beim Absenden kurz in einer geschützten Datei ab. Sobald die Anfrage bei uns angekommen ist, wird die Datei automatisch gelöscht, in der Regel nach wenigen Sekunden. Klappt die Zustellung nicht sofort, bleibt sie bis zum nächsten erfolgreichen Versuch gespeichert.</p>
                            <p>Weiterverarbeitet werden deine Angaben {aufgaben ? 'in unserem E-Mail-Postfach und in unserer Aufgabenverwaltung' : 'in unserem E-Mail-Postfach'} (siehe Abschnitt 5). Rechtsgrundlage ist die Bearbeitung deiner Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse, dass sie zuverlässig ankommt (Art. 6 Abs. 1 lit. f DSGVO).</p>
                        </Abschnitt>

                        <Abschnitt titel="5. Energie-Check, Gewerbe-Anfrage und Bestpreis-Angebot">
                            <p>Wenn du den Energie-Check, die Gewerbe-Anfrage oder das Bestpreis-Formular absendest, verarbeiten wir deine Angaben, um dir ein Angebot zu machen und dich dazu zu kontaktieren. Das sind deine Kontaktdaten (Name, E-Mail-Adresse, Telefonnummer, bei Gewerbe die Firma), Postleitzahl und deine Antworten zu Gebäude, Verbrauch und Wünschen sowie beim Bestpreis-Formular das Angebot, das du hochlädst.</p>
                            <p>Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen auf deine Anfrage hin (Art. 6 Abs. 1 lit. b DSGVO). Deine Angaben geben wir nicht an Dritte weiter, außer an die in dieser Erklärung genannten Dienstleister, die sie in unserem Auftrag verarbeiten.</p>
                            <p>Kommt kein Auftrag zustande, löschen wir deine Anfrage, sobald sie abschließend bearbeitet ist, spätestens nach 24 Monaten. Kommt ein Auftrag zustande, gelten die gesetzlichen Aufbewahrungsfristen des Handels- und Steuerrechts (bis zu zehn Jahre).</p>
                            <p>Zur Abwehr von Programmen, die Formulare automatisch ausfüllen, enthalten die Formulare ein für Menschen unsichtbares Feld und einen Zeitstempel, wann das Formular geladen wurde. Beides wird nur beim Absenden geprüft und nicht gespeichert (Art. 6 Abs. 1 lit. f DSGVO).</p>
                            <p>Damit du den Energie-Check unterbrechen kannst, merkt sich dein Browser deine bisherigen Antworten (localStorage, Eintrag „sol-energie-check“), ohne deine Kontaktdaten. Das ist für die von dir gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst den Eintrag jederzeit über die Einstellungen deines Browsers löschen.</p>

                            {mail && (
                                <>
                                    <Unter>E-Mail-Benachrichtigung und Bestätigung</Unter>
                                    <p>Nach dem Absenden verschickt unser Server zwei E-Mails: eine Benachrichtigung mit deinen Angaben an uns und, wenn du eine gültige E-Mail-Adresse angegeben hast, eine Bestätigung an dich. Die Bestätigung enthält nur eine Zusammenfassung deiner Auswahl. Beim Bestpreis-Formular hängt das hochgeladene Angebot an der Mail an uns.</p>
                                    {mail === 'google' ? (
                                    <p>Versendet und empfangen werden die Mails über unser Postfach bei Google Workspace. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google verarbeitet dabei Absender, Empfänger, Betreff und Inhalt der Mails in unserem Auftrag; mit dem Anbieter gilt ein Vertrag über Auftragsverarbeitung. Dabei können Daten auch in den USA verarbeitet werden. Die Übermittlung stützt sich auf die Zertifizierung der Google LLC nach dem EU-US Data Privacy Framework und auf die Standardvertragsklauseln der EU-Kommission. Mehr: <Verweis href="https://policies.google.com/privacy?hl=de">policies.google.com/privacy</Verweis>.</p>
                                    ) : mail === 'postfach' ? (
                                    <>
                                        <p>Versendet werden die Mails über unser Postfach bei der Mittwald CM Service GmbH &amp; Co. KG, Königsberger Straße 4-6, 32339 Espelkamp. Mittwald verarbeitet dabei Absender, Empfänger, Betreff und Inhalt der Mails in unserem Auftrag; mit dem Anbieter gilt ein Vertrag über Auftragsverarbeitung.</p>
                                        <p>Deine Anfrage kommt in unserem Postfach bei Google Workspace an. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland; auch hier gilt ein Vertrag über Auftragsverarbeitung. Dabei können Daten auch in den USA verarbeitet werden. Die Übermittlung stützt sich auf die Zertifizierung der Google LLC nach dem EU-US Data Privacy Framework und auf die Standardvertragsklauseln der EU-Kommission. Mehr: <Verweis href="https://policies.google.com/privacy?hl=de">policies.google.com/privacy</Verweis>.</p>
                                    </>
                                    ) : (
                                    <p>Versendet werden die Mails über den Dienst Resend der Resend, Inc., USA. Resend verarbeitet dabei Absender, Empfänger, Betreff und Inhalt der Mails in unserem Auftrag; laut Anbieter findet die Verarbeitung überwiegend in den USA statt, und Protokolle zu den gesendeten Mails (einschließlich Inhalt) speichert der Anbieter für einen begrenzten Zeitraum. Mit dem Anbieter gilt ein Vertrag über Auftragsverarbeitung. Die Übermittlung in die USA stützt sich auf die Standardvertragsklauseln der EU-Kommission und auf die Zertifizierung des Anbieters nach dem EU-US Data Privacy Framework. Mehr: <Verweis href="https://resend.com/legal/privacy-policy">resend.com/legal/privacy-policy</Verweis>.</p>
                                    )}
                                    <p>Rechtsgrundlage ist die Bearbeitung deiner Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Zur Abwehr von Missbrauch prüfen wir außerdem, ob dieselbe E-Mail-Adresse innerhalb eines Tages mehrfach eingetragen wurde; dann schicken wir keine weitere Bestätigung (Art. 6 Abs. 1 lit. f DSGVO).</p>
                                </>
                            )}

                            {aufgaben && (
                                <>
                                    <Unter>Aufgabenverwaltung (MeisterTask)</Unter>
                                    <p>Damit keine Anfrage liegen bleibt, legt unser Server zu jeder Anfrage eine Aufgabe in unserer Aufgabenverwaltung MeisterTask an. Die Aufgabe enthält dieselben Angaben wie die E-Mail an uns, beim Bestpreis-Formular auch das hochgeladene Angebot.</p>
                                    <p>Anbieter ist die MeisterLabs GmbH, Zugspitzstraße 2, 85591 Vaterstetten, Deutschland. Sie verarbeitet die Daten in unserem Auftrag; mit dem Anbieter gilt ein Vertrag über Auftragsverarbeitung. Rechtsgrundlage ist die Bearbeitung deiner Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Mehr: <Verweis href="https://www.meistertask.com/pages/de/privacy">meistertask.com/pages/de/privacy</Verweis>.</p>
                                </>
                            )}
                        </Abschnitt>

                        {chat && (
                            <Abschnitt titel="6. KI-Assistent im Chatfenster">
                                <p>Unten rechts kannst du einem KI-Assistenten Fragen stellen. Du schreibst dort mit einer KI, nicht mit einem Menschen. Die Antworten werden automatisch erzeugt und können Fehler enthalten; verbindlich sind nur unsere Angebote.</p>
                                <p>Nur wenn du eine Nachricht absendest, geht ihr Text über unseren Server an die Anthropic, PBC, 548 Market Street, PMB 90375, San Francisco, CA 94104, USA, die die Antwort formuliert. Welche Abschnitte unserer Wissensbasis (zum Beispiel die AGB) zur Frage passen, wählt unser Server selbst aus; dafür geht nichts an einen weiteren Anbieter. Dabei werden die Daten in den USA verarbeitet. Die Übermittlung stützt sich auf die Standardvertragsklauseln der EU-Kommission bzw. eine Zertifizierung nach dem EU-US Data Privacy Framework.</p>
                                <p>Wir speichern den Chatverlauf nicht. Der Anbieter bewahrt Anfragen nach eigenen Angaben für einen begrenzten Zeitraum (in der Regel bis zu 30 Tage) zur Missbrauchserkennung auf und nutzt sie nicht zum Training seiner Modelle. Bitte gib im Chat keine Gesundheitsdaten, Bankdaten oder andere sensible Angaben ein.</p>
                                <p>Rechtsgrundlage ist unser berechtigtes Interesse, Fragen zu unseren Leistungen schnell zu beantworten (Art. 6 Abs. 1 lit. f DSGVO), bei Fragen zu einem konkreten Angebot Art. 6 Abs. 1 lit. b DSGVO. Mehr: <Verweis href="https://www.anthropic.com/legal/privacy">anthropic.com/legal/privacy</Verweis>.</p>
                            </Abschnitt>
                        )}

                        <Abschnitt titel={`${nr(7)}. Keine Cookies, keine Reichweitenmessung`}>
                            <p>Diese Website setzt keine Cookies und misst nicht, wie du sie nutzt. Dein Browser speichert nur den Zwischenstand des Energie-Checks, und erst, wenn du etwas eingibst (siehe Abschnitt 5). Deshalb fragen wir dich auch nicht nach einer Einwilligung.</p>
                        </Abschnitt>

                        <Abschnitt titel={`${nr(8)}. Kontakt per E-Mail oder Telefon`}>
                            <p>Wenn du uns per E-Mail oder Telefon kontaktierst, verarbeiten wir deine Angaben, um dein Anliegen zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO, sonst Art. 6 Abs. 1 lit. f DSGVO). Die Löschung richtet sich nach Abschnitt 5.</p>
                        </Abschnitt>

                        <Abschnitt titel={`${nr(9)}. Deine Rechte`}>
                            <p>Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine erteilte Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO). Eine kurze Nachricht an die Adresse in Abschnitt 1 genügt.</p>
                            <p className="font-semibold">Widerspruchsrecht (Art. 21 DSGVO): Verarbeiten wir deine Daten auf Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO), kannst du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten deine Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen. Gegen eine Verarbeitung zur Direktwerbung kannst du jederzeit ohne Angabe von Gründen widersprechen.</p>
                            <p>Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für uns zuständig ist die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Kavalleriestraße 2–4, 40213 Düsseldorf, <Verweis href="https://www.ldi.nrw.de">www.ldi.nrw.de</Verweis>.</p>
                        </Abschnitt>

                        <Abschnitt titel={`${nr(10)}. Weitere Hinweise`}>
                            <p>Du bist nicht verpflichtet, uns Daten zu geben. Ohne Kontaktdaten können wir dir allerdings kein Angebot schicken. Eine automatisierte Entscheidungsfindung im Sinne von Art. 22 DSGVO findet nicht statt; die Ergebnisse des Energie-Checks sind eine unverbindliche Ersteinschätzung.</p>
                            <p>Die Website ist per TLS verschlüsselt. Du erkennst das an „https://“ und dem Schloss-Symbol in der Adresszeile.</p>
                        </Abschnitt>

                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
