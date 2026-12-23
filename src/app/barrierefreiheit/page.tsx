import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { FREIGABEN } from '@/config/site';

/*
 * Erklärung zur Barrierefreiheit. Sie beschreibt den technischen Zustand dieser Website: Wer eine
 * Barriere behebt oder findet, ändert diese Seite im selben Commit. Sie sagt
 * ausdrücklich, was NICHT geprüft ist; eine pauschale Konformitätsbehauptung
 * wäre falsch.
 */

/** Stand dieser Erklärung. Bei jeder Prüfung mitziehen, sonst altert sie lautlos. */
const STAND = '23. Dezember 2026';

export const metadata: Metadata = {
    title: 'Erklärung zur Barrierefreiheit | Sol-Energy24',
    description: 'Stand der Barrierefreiheit dieser Website, bekannte Einschränkungen und wie du Barrieren melden kannst.',
    alternates: { canonical: '/barrierefreiheit' },
};

function Abschnitt({ titel, children }: { titel: string; children: ReactNode }) {
    return (
        <section>
            <h2 className="text-xl font-semibold text-black mb-3">{titel}</h2>
            <div className="space-y-2">{children}</div>
        </section>
    );
}

export default function BarrierefreiheitPage() {
    const betreff = encodeURIComponent('Barriere auf der Website von Sol-Energy24');

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-28 pb-20">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h1 className="text-4xl font-bold text-black mb-4">Erklärung zur Barrierefreiheit</h1>
                    <p className="text-sm text-black mb-10">Stand: {STAND}</p>

                    <div className="space-y-8 text-black leading-relaxed">
                        <Abschnitt titel="Was wir anstreben">
                            <p>Diese Website soll für alle nutzbar sein, auch mit Screenreader, nur mit der Tastatur, mit starker Vergrößerung oder bei eingeschränktem Farbsehen. Maßstab sind die <strong>Web Content Accessibility Guidelines (WCAG) 2.2, Stufe AA</strong>. Sie bauen auf der Fassung 2.1 auf, die der europäischen Norm EN 301 549 in der Version 3.2.1 zugrunde liegt.</p>
                        </Abschnitt>

                        <Abschnitt titel="Stand der Vereinbarkeit: teilweise vereinbar">
                            <p>Die Website ist <strong>teilweise</strong> mit WCAG 2.2 AA vereinbar. Eine vollständige Prüfung durch Dritte hat <strong>nicht</strong> stattgefunden.</p>
                            <p><strong>Bekannte Einschränkungen:</strong></p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Kein vollständiges Audit.</strong> Geprüft wird mit automatisierten Werkzeugen und stichprobenhaft per Tastatur. Automatische Prüfungen finden erfahrungsgemäß nur etwa ein Drittel der Probleme.</li>
                                <li><strong>Energie-Check.</strong> Ob jeder Schritt mit Screenreader vollständig verständlich ist, haben wir noch nicht geprüft. Du erreichst uns jederzeit auch per Telefon oder E-Mail.</li>
                                {FREIGABEN.chatbot && <li><strong>KI-Assistent.</strong> Die Antworten im Chatfenster erscheinen nach und nach. Screenreader lesen sie unter Umständen erst vor, wenn die Antwort vollständig ist.</li>}
                                <li><strong>Bewegung.</strong> Abschnitte werden beim Scrollen eingeblendet. Hast du in deinem Betriebssystem „Bewegung reduzieren“ eingestellt, steht alles sofort da.</li>
                                <li><strong>Dateien.</strong> Für Dateien, die du hochlädst oder die wir dir schicken (zum Beispiel Angebote als PDF), können wir keine Barrierefreiheit zusichern.</li>
                            </ul>
                        </Abschnitt>

                        <Abschnitt titel="Barriere melden">
                            <p>Wenn dir etwas auffällt, zum Beispiel eine Stelle, die du mit der Tastatur nicht erreichst, ein Text, der zu schwach ist, oder eine Grafik ohne Beschreibung: Schreib uns.</p>
                            <p>
                                <a href={`mailto:info@sol-energy24.de?subject=${betreff}`} className="text-sky-700 hover:underline">info@sol-energy24.de</a><br />
                                Telefon: +49 (0) 2133 / 8688820
                            </p>
                            <p>Wir antworten innerhalb von zwei Wochen. Nenn uns dabei möglichst die Seite und das Gerät oder Hilfsmittel, das du verwendest.</p>
                            <p>Bist du mit der Antwort nicht zufrieden, kannst du dich an die Marktüberwachungsstelle der Länder für die Barrierefreiheit von Produkten und Dienstleistungen (MLBF) wenden.</p>
                            <p><Link href="/" className="text-sky-700 hover:underline">Zurück zur Startseite</Link></p>
                        </Abschnitt>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
