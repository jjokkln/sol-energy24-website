import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'AGB | Sol-Energy24',
    description: 'Allgemeine Geschäftsbedingungen der Sol Energy24 „Daniel Rempe", Dormagen.',
};

export default function AGBPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-28 pb-20">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h1 className="text-3xl sm:text-4xl font-bold text-black mb-10 break-words hyphens-auto">Allgemeine Geschäftsbedingungen (AGB)</h1>
                    <p className="text-sm text-black mb-8">der Sol Energy24 „Daniel Rempe", Dormagen</p>

                    <div className="space-y-8 text-black leading-relaxed">

                        {/* 1. Allgemeiner Geltungsbereich */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">1. Allgemeiner Geltungsbereich</h2>

                            <h3 className="text-base font-medium text-black mb-2">1.1</h3>
                            <p>Diese Allgemeinen Geschäftsbedingungen (kurz „AGB" genannt) gelten ausschließlich für alle Geschäftsbeziehungen und sämtliche daraus erfolgenden Lieferungen und Leistungen zwischen der Sol Energy24 „Daniel Rempe" (nachfolgend „Sol Energy 24") und allen Kunden, unabhängig davon, ob diese Verbraucher im Sinne von § 13 BGB, Unternehmer gemäß § 14 BGB oder öffentliche Einrichtungen und Körperschaften etc. sind (nachfolgend „Kunde" genannt). Soweit für einen der genannten Kundenkreise etwas Abweichendes gilt, wird in den AGB hierauf ausdrücklich hingewiesen. Diese AGB finden, wenn nichts anderes ausdrücklich vereinbart wurde, auch auf alle etwaigen Folgegeschäfte mit dem Kunden Anwendung. Maßgebend ist stets die Fassung der AGB zum Zeitpunkt der jeweiligen Auftragserteilung. Individualvereinbarungen haben grundsätzlich Vorrang vor den AGB.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">1.2</h3>
                            <p>Im Geschäftsverkehr mit Unternehmern im Sinne des § 14 BGB gelten Allgemeine Geschäftsbedingungen des Kunden auch dann nicht, wenn Sol Energy24 „Daniel Rempe" ihnen im Einzelfall nicht widersprochen hat. Ist der Kunde Verbraucher bekommt er bei Auftragserteilung zusammen mit den übrigen Vertragsdokumenten einen Ausdruck der aktuellen AGB ausgehändigt.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">1.3</h3>
                            <p>Die Auftragsbestätigung und damit das Zustandekommen des Vertrages steht grundsätzlich unter dem Vorbehalt einer positiven Netzverträglichkeitsprüfung durch den örtlichen Netzbetreiber.</p>
                        </section>

                        {/* 2. Angebote und Vertragsabschluss */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">2. Angebote und Vertragsabschluss</h2>

                            <h3 className="text-base font-medium text-black mb-2">2.1</h3>
                            <p>Angebote von Sol Energy24 „Daniel Rempe" sind grundsätzlich freibleibend und unverbindlich. Angaben in Prospekten, Katalogen und auf der Internetseite stellen keine bindenden Angebote dar und dienen ausschließlich der Bewerbung und Veranschaulichung.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">2.2</h3>
                            <p>Aufträge und Bestellungen des Kunden, die grundsätzlich als Angebote im Rechtssinne gelten, sind für den Kunden rechtsverbindlich und ab ihrem Eingang für Sol Energy24 „Daniel Rempe" zwei Wochen bindend. Wird der Auftrag von Sol Energy24 „Daniel Rempe" angenommen, so erfolgt Annahme des Auftrags durch entsprechende Auftragsbestätigung, welche dem Kunden innerhalb der Zweiwochenfrist zugehen wird. Damit der Vertrag zustande gekommen. Die nach dem Vertrag zu erbringenden Lieferungen und Leistungen ergeben sich ausschließlich und in nacheinander aus der Auftragsbestätigung einschließlich der dort genannten Preise, und – soweit der Kunde Sol Energy24 „Daniel Rempe" den Auftrag erteilt, bei Dritten benötigte Unterlagen und Auskünfte einzuholen – aus der diesbezüglichen Vollmacht sowie aus späteren Zusatz- und Erweiterungsvereinbarungen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">2.3</h3>
                            <p>Die Korrespondenz zwischen den Vertragsparteien erfolgt wahlweise in Schrift- oder Textform (E-Mail). Korrespondenz per SMS, WhatsApp oder sonstigen Nachrichtendiensten werden von Sol Energy24 „Daniel Rempe" nicht akzeptiert. Erklärungen in Textform, die Vertragsinhalte (wechselseitige zu erbringende Lieferungen und Leistungen unmittelbar betreffen, sind vom jeweiligen Empfänger in Textform zu bestätigen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">2.4</h3>
                            <p>Zeichnungen, Fotos, Beispielbilder und Kalkulationen sind geistiges Eigentum von Sol Energy24 „Daniel Rempe", sind urheberrechtlich geschützt, und dürfen ohne vorherige Zustimmung von Sol Energy24 „Daniel Rempe" weder an Dritte weitergegeben noch für Zwecke verwendet werden, die nicht in unmittelbarem Zusammenhang mit dem abgeschlossenen Vertrag stehen.</p>
                        </section>

                        {/* 3. Liefer- und Leistungspflichten */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">3. Liefer- und Leistungspflichten von Sol Energy24 „Daniel Rempe"</h2>

                            <h3 className="text-base font-medium text-black mb-2">3.1</h3>
                            <p>Sol Energy24 „Daniel Rempe" ist verpflichtet, die Leistungen entsprechend der Auftragsbestätigung und etwaiger Zusatzaufgaben ordnungsgemäß und dem aktuellen Stand der Technik entsprechend zu erbringen. Sol Energy24 „Daniel Rempe" hat das Recht, jederzeit, auch ohne Rücksprache mit dem Kunden, Konstruktionsänderungen vorzunehmen, soweit diese technisch geboten sind, und dadurch der Umfang der vertraglich vereinbarten Leistung und die Funktions- und Leistungsfähigkeit der gelieferten Photovoltaik-Anlagen nicht beeinträchtigt wird.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">3.2</h3>
                            <p>Sol Energy24 „Daniel Rempe" ist weiterhin verpflichtet, die als verbindlich bezeichneten Lieferfristen einzuhalten. Liefertermine sind nur dann verbindlich, wenn sie ausdrücklich als solche in der Auftragsbestätigung bezeichnet wurden.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">3.3</h3>
                            <p>Nicht verbindliche Liefertermine gelten als voraussichtliche Liefertermine und stehen grundsätzlich unter dem Vorbehalt einer rechtzeitigen und mangelfreien Selbstbelieferung von Sol Energy24 „Daniel Rempe" durch den Hersteller bzw. Zwischenhändler. Weiterhin stehen sie bei Außenmontagen unter dem Vorbehalt solcher Witterungsverhältnisse, welche eine für Mensch und Material gefahrlose und technisch problemlose Außenmontage zulassen. Über die Durchführbarkeit von solchen Arbeiten entscheidet ausschließlich Sol Energy24 „Daniel Rempe".</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">3.4</h3>
                            <p>Sol Energy24 „Daniel Rempe" haftet nicht für Lieferverzögerungen, die in Folge von höherer Gewalt (Naturkatastrophen) und anderen von Sol Energy24 „Daniel Rempe" nicht zu vertretenden Umständen eintreten, wie z.B. Arbeitskämpfe und Unterbrechung von Lieferketten.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">3.5</h3>
                            <p>Montage, Inbetriebnahme, Einregelung oder ähnliche Leistungen werden von Sol Energy24 „Daniel Rempe" auf Wunsch ausgeführt und die Kosten hierfür dem Kunden in Rechnung gestellt. Dies gilt nicht, sofern diese Leistungen Bestandteil der Auftragsbestätigung sind.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">3.6</h3>
                            <p>Alle Lieferungen erfolgen ab der Niederlassung von Sol Energy24 „Daniel Rempe" auf Kosten und Gefahr des Kunden. Werden Material und/oder Kaufgegenstände bei einem Unternehmer als Vertragspartner auf Verlangen des Kunden an einen anderen Ort als den Erfüllungsort von Sol Energy24 „Daniel Rempe" versendet, so geht die Gefahr des zufälligen Untergangs oder der zufälligen Verschlechterung mit Übergabe an den Frachtführer auf den Kunden über.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">3.7</h3>
                            <p>Sol Energy24 „Daniel Rempe" ist auch zu Teilleistungen berechtigt, sofern diese für den Kunden zumutbar ist.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">3.8</h3>
                            <p>Im Rahmen einer Wartung bereits installierter Photovoltaik-Anlagen stellt Sol Energy24 „Daniel Rempe" die erforderlichen Geräte und entmineralisiertes Wasser in ausreichender Menge auf eigene Kosten zur Verfügung.</p>
                        </section>

                        {/* 4. Mitwirkungspflichten des Kunden */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">4. Mitwirkungspflichten des Kunden</h2>

                            <h3 className="text-base font-medium text-black mb-2">4.1</h3>
                            <p>Der Kunde hat die vereinbarten Zahlungen termingerecht und ohne Abzug an Sol Energy24 „Daniel Rempe" zu leisten und mangelfreie Leistungen von Sol Energy24 „Daniel Rempe". Eine Aufrechnung mit Gegenforderungen ist nur zulässig, wenn diese unbestritten sind oder rechtskräftig festgestellt wurden.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.2</h3>
                            <p>Der Kunde ist verpflichtet, rechtzeitig behördliche und sonstige Genehmigungen und Bauunterlagen einzuholen und technische Fragen, die nicht in den Zuständigkeitsbereich von Sol Energy24 „Daniel Rempe" fallen und auch nicht Bestandteil des Auftrags sind, zu klären, wie z.B. die Prüfung der Statik.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.3</h3>
                            <p>Sofern für Installation und Montage eine Einrüstung mittels Baugerüstes einer oder mehrerer Hauswände notwendig ist, hat der Kunde dafür Sorge zu tragen, dass die zur Aufstellung benötigten Flächen einschließlich der Zuwege frei und die Oberleitungen isoliert sind, so dass das Baugerüst ohne Verzögerung aufgestellt werden kann. Für eine rechtzeitige Einholung von Genehmigungen der Gemeinde- oder Stadtverwaltung, der Denkmalschutzbehörde und anderer Genehmigungsstellen ist ausschließlich der Kunde zuständig. Etwaige Kosten für Genehmigungen und/oder weitere Auflagen trägt der Kunde.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.4</h3>
                            <p>Der Kunde ist außerdem verpflichtet, Sol Energy24 „Daniel Rempe" unentgeltlich einen Strom und Wasseranschluss sowie ausreichend Lager- und Arbeitsplatz zur Verfügung zu stellen und dafür zu sorgen, dass Material und Ware am Installationsort abgeladen und für die Dauer der Arbeiten diebstahlsicher dort gelagert werden können. Einzelheiten wird der Kunde vor der Anlieferung mit Sol Energy24 „Daniel Rempe" abstimmen. Außerdem wird er Sol Energy24 „Daniel Rempe" oder den von Sol Energy24 „Daniel Rempe" beauftragten Unternehmen den Zutritt zu allen Flächen und zu allen Räumen gewähren, auf denen Elemente der Photovoltaik-Anlage zu installieren sind.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.5</h3>
                            <p>Der Kunde hat vereinbarte Anlieferzeiten von Material und Ware einzuhalten. Kommt der Kunde dieser Verpflichtung nicht nach, und entstehen dadurch Stand- oder Wartezeiten, so werden diese dem Kunden von Sol Energy24 „Daniel Rempe" berechnet.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.6</h3>
                            <p>Der Kunde wird dafür sorgen, dass überstehende Bauteile, An- und Einbauten, wie z.B. Dachfenster, Flächenfenster, Wintergärten, Markisen etc. vor Montagebeginn gesichert und gegen Schäden ausreichend geschützt sind.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.7</h3>
                            <p>Kommt der Kunde seinen vorgenannten Mitwirkungspflichten nicht nach und entstehen dadurch Behinderungen bei der Montage oder begleitenden Arbeiten, so ist Sol Energy 24 berechtigt, die Arbeiten so lange einzustellen, bis die Hindernisse durch den Kunden beseitigt wurden. Soweit damit Kosten für Sol Energy24 „Daniel Rempe" verbunden sind, trägt diese der Kunde. Gleiches gilt, wenn der Kunde mit einer vereinbarten Zahlung trotz Mahnung und Fristsetzung mehr als zwei Wochen in Rückstand ist.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.8</h3>
                            <p>Treten Liefer- und/oder Montageverzögerungen durch Verschulden des Kunden auf, sind entsprechende Zusatzkosten und entstehende Nutzungsausfälle, die bei Sol Energy24 „Daniel Rempe" entstehen, vom Kunden zu tragen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.9</h3>
                            <p>Im Rahmen einer Wartung bereits installierter Photovoltaik-Anlagen stellt der Kunde den Strom für die zur Reinigung eingesetzten Geräte auf seine Kosten zur Verfügung.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">4.10</h3>
                            <p>Förderungsanträge und Anträge auf Subventionen, die die Photovoltaik-Anlage betreffen, sind ausschließlich durch den Kunden unter Beachtung der jeweiligen Richtlinien für die Anträge zu stellen.</p>
                        </section>

                        {/* 5. Preise und Zahlung */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">5. Preise und Zahlung</h2>

                            <h3 className="text-base font-medium text-black mb-2">5.1</h3>
                            <p>Preise, Liefer- und Zahlungsbedingungen ergeben sich aus der Auftragsbestätigung. Die dort ausgewiesenen Preise verstehen sich inklusive Mehrwertsteuer, welche jedoch in Rechnungen gesondert ausgewiesen wird. Hinzukommen, sofern nicht ausdrücklich freie Lieferung ab Lager vereinbart wurde, die Fracht- bzw. Portokosten.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">5.2</h3>
                            <p>Soweit nicht etwas anderes ausdrücklich vereinbart wurde, sind von dem Preis folgende Positionen umfasst: die Lieferung von Photovoltaik-Generator (Module), Wechselrichter, das komplette Befestigungssystem, AC-Solarkabel sowie die Installation der Photovoltaik-Anlage bis zum Wechselrichter und dem Wechselstromanschluss (ausgenommen die Neuinstallation eines Zählerschrankes sowie außergewöhnliche Zusatzkosten durch nicht vorhersehbare Gegebenheiten an der vorhandenen Elektroinstallation).</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">5.3</h3>
                            <p>Rechnungen sind vom Kunden sofort und ohne Abzug zahlbar, spätestens jedoch innerhalb von 14 Tagen ab Rechnungsdatum. Der Kunde wird hiermit darauf hingewiesen, dass er sich gemäß § 286 Abs. 3 BGB spätestens dann in Verzug gerät, wenn er nicht innerhalb von 30 Tagen nach Fälligkeit und Zugang einer Rechnung Zahlung geleistet hat. Der Kunde ist im Falle des Verzuges neben der Zahlung von Verzugszinsen (5 Prozentpunkte über dem Basiszinssatz bei Verbrauchern, sonst Prozentpunkte über dem Basiszinssatz) auch verpflichtet, den darüberhinausgehenden Verzugsschaden entsprechend den gesetzlichen Bestimmungen zu ersetzen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">5.4</h3>
                            <p>Sollten nicht funktionsrelevante Teile der Photovoltaik-Anlage am Ende der Montage fehlen oder defekt sein, ist der Kunde lediglich berechtigt, die Zahlungen in der Höhe zurückzuhalten, die dem Wert, der zu liefernden oder auszutauschenden Teile entspricht. Ein weitergehendes Zurückbehaltungsrecht steht dem Kunden nicht zu.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">5.5</h3>
                            <p>Eine Mehrwertsteuererhöhung wird bei Unternehmern sofort, bei Verbrauchern dann erst weiterberechnet, wenn Material bzw. Ware nach Ablauf von vier Monaten nach dem Vertragsschluss geliefert wird.</p>
                        </section>

                        {/* 6. Eigentumsvorbehalt */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">6. Eigentumsvorbehalt</h2>

                            <h3 className="text-base font-medium text-black mb-2">6.1</h3>
                            <p>Sol Energy24 „Daniel Rempe" behält sich an allen, dem Kunden gelieferten Gegenständen das Eigentum bis zur vollständigen Bezahlung der in der Auftragsbestätigung samt etwaigen Nachträgen sowie in weiteren, selbständigen Aufträgen genannten Vergütung vor.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">6.2</h3>
                            <p>Der Kunde ist verpflichtet, während des Eigentumsvorbehaltes alle Gegenstände, die dem Eigentumsvorbehalt unterliegen, pfleglich zu behandeln, auf seine Kosten zum Neuwert zu versichern, und erforderliche Wartungen regelmäßig auf Basis eines mit Sol Energy24 „Daniel Rempe" abzuschließenden Wartungsvertrages durchführen zu lassen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">6.3</h3>
                            <p>Soweit gelieferte Teile fest mit dem Eigentum des Kunden verbunden wurde, so gilt diese Verbindung solange als vorübergehend, bis der Kunde die Zahlungen vollständig erbracht hat, und gehen erst danach in das Eigentum des Kunden über. Sol Energy24 „Daniel Rempe" ist für die Dauer des Eigentumsvorbehaltes jederzeit berechtigt, gelieferte und verbaute Teile wieder abzubauen und an sich zu nehmen, sollte der Kunde seiner Zahlungsverpflichtung trotz Mahnung mit Fristsetzung nicht nachkommen. Der Kunde ist in einem solchen Fall verpflichtet, Sol Energy24 „Daniel Rempe" den erforderlichen Zugang zum Abbau und Abholung der Teile zu gewähren.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">6.4</h3>
                            <p>Erwirkt ein Dritter eine Pfändung auf die dem Eigentumsvorbehalt von Sol Energy24 „Daniel Rempe" unterliegenden Teile oder meldet der Kunde Insolvenz an, solange der Eigentumsvorbehalt von Sol Energy24 „Daniel Rempe" noch besteht, so hat er hiervon Sol Energy24 „Daniel Rempe" zur Möglichkeit der Geltendmachung ihrer Rechte unverzüglich zu informieren. Unterlässt der Kunde diese Information haftet er gegenüber Sol Energy24 „Daniel Rempe" für den daraus entstehenden Schaden.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">6.5</h3>
                            <p>Veräußert der Kunde von Sol Energy24 „Daniel Rempe" gelieferte Teile, die unter Eigentumsvorbehalt stehen, so ist der Kunde verpflichtet, den erzielten Kaufpreis bzw. die Kaufpreisforderung gegenüber dem Abnehmer an Sol Energy24 „Daniel Rempe" abzutreten.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">6.6</h3>
                            <p>Der Verwertungserlös, den Sol Energy24 „Daniel Rempe" beim Verkauf im Rahmen des Eigentumsvorbehalts zurückgeholter Teile erzielt, wird abzüglich der Demontagekosten mit der Forderung gegenüber dem Kunden verrechnet.</p>
                        </section>

                        {/* 7. Gefahrübergang */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">7. Gefahrübergang</h2>
                            <p>Die Gefahr eines zufälligen Untergangs oder einer zufälligen Verschlechterung geht mit dem Anschluss der Photovoltaik-Anlage an das Stromnetz und Abnahme des Kunden auf diesen über. Werden lediglich einzelne Teile geliefert, so geht die Gefahr bei Verbrauchern gemäß § 13 mit Ablieferung beim Kunden bzw. mit Abschluss der Montage und Abnahme über. Bei Unternehmern und juristischen Personen des öffentlichen Rechts geht die Gefahr mit Übergabe an den Frachtführer auf den Kunden über, ansonsten ebenfalls mit Lieferung an den Kunden bzw. Abschluss der Montage und Abnahme durch den Kunden.</p>
                        </section>

                        {/* 8. Gewährleistung und Haftung */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">8. Gewährleistung und Haftung</h2>

                            <h3 className="text-base font-medium text-black mb-2">8.1</h3>
                            <p>Sollte ein Mangel an der Photovoltaik-Anlage oder von Sol Energy24 „Daniel Rempe" geleiferten Teilen vorliegen, sind diese vom Kunden Sol Energy24 „Daniel Rempe" unverzüglich nach Feststellung des Mangels anzuzeigen. Sol Energy24 „Daniel Rempe" wird dann in angemessener Frist nach eigener Wahl entweder die bestehenden Mängel beseitigen oder eine Neulieferung vornehmen. Die im Rahmen einer Mängelbeseitigung entstehenden Kosten trägt Sol Energy24 „Daniel Rempe".</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.2</h3>
                            <p>Keinen Mangel stellen geringe Farbabweichungen und sonstige, nicht funktionsrelevante Abweichungen, die keine Funktionseinschränkungen beinhalten, dar. Diese lösen keinen Gewährleistungsanspruch aus.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.3</h3>
                            <p>Ist der Kunde Unternehmer, so ist er gemäß § 377 HGB zur unverzüglichen Untersuchung der gelieferten Ware verpflichtet und hat etwaige Mängel oder Fehlmengen innerhalb von 7 Tagen schriftlich gegenüber Sol Energy24 „Daniel Rempe" anzuzeigen. Ein Unterlassen dieser Untersuchungspflicht führt zum Verlust der Gewährleistungsansprüche, es sei denn ein Mangel wurde von Sol Energy24 „Daniel Rempe", obwohl bekannt, verschwiegen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.4</h3>
                            <p>Ist der Kunde Verbraucher, so ist er zur Minderung des vereinbarten Preises in angemessenem Umfang erst berechtigt, wenn zwei Nachbesserungsversuche von Sol Energy24 „Daniel Rempe" gescheitert sind. Zum Rücktritt ist der Kunde nur berechtigt, sollte Sol Energy24 „Daniel Rempe" vorsätzlich handeln oder die Nachbesserung schuldhaft in nicht mehr zu vertretendem Ausmaß verzögern.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.5</h3>
                            <p>Bei Kunden, die Unternehmer oder juristische Personen des öffentliches Recht sind, erstreckt sich die Gewährleistung nicht auf die Eignung der gelieferten Anlage oder Waren zu den vom Kunden angestrebten wirtschaftlichen Zielen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.6</h3>
                            <p>Bei direkten und indirekten Schäden (Folgeschäden) ist die Haftung von Sol Energy24 „Daniel Rempe" auf vorsätzlich oder grob fahrlässig herbeigeführte Schäden begrenzt. Für leichte Fahrlässigkeit ist eine Haftung auf Schadensersatz ausgeschlossen. Diese Haftungsbegrenzung gilt jedoch nicht für Schadensersatzansprüche bei Verletzungen des Lebens, des Körpers, der Gesundheit und bei der Verletzung wesentlicher Vertragsverletzungen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.7</h3>
                            <p>Ferner gilt der Haftungsausschluss nicht für Schäden wegen Produkthaftung und für alle anderen Schäden, für die eine Haftung aufgrund gesetzlicher Bestimmungen nicht ausgeschlossen oder limitiert werden darf, sowie dann nicht, wenn Sol Energy24 „Daniel Rempe" einen Mangel arglistig verschweigen hat oder von Sol Energy24 „Daniel Rempe" eine Garantie für die Beschaffenheit eines Vertragsgegenstandes übernommen wurde.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.8</h3>
                            <p>Diese Haftungsregelungen gelten auch für Schäden, die von Erfüllungsgehilfen von Sol Energy24 „Daniel Rempe" verursacht wurden.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.9</h3>
                            <p>Der Kunde wurde darüber belehrt, dass die Leistung einer Photovoltaikanlage sowohl höher als auch niedriger ausfallen kann, als in der Auftragsbestätigung angegeben, und dass der in der Auftragsbestätigung angegebene Preis sich ausschließlich an der Anzahl der Module und der Leistung der Module auf Basis des Flashwertes des Modulherstellers orientiert. Es handelt sich somit um eine Maximalleistung unter optimalen Bedingungen, welche von Sol Energy24 „Daniel Rempe" nicht garantiert werden kann, und für die eine Haftung nicht übernommen wird.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.10</h3>
                            <p>Keinerlei Haftung übernimmt Sol Energy24 „Daniel Rempe", wenn der Kunde Förderanträge nicht rechtzeitig stellt oder die Fördervoraussetzungen nicht eingehalten werden. In solchen Fällen begründet eine fehlende Förderung/Subvention kein Rücktrittsrecht des Kunden von einem bereits erteilten Auftrag.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.11</h3>
                            <p>Von der Gewährleistung ausgeschlossen sind natürliche Abnutzung, unsachgemäße Behandlung durch den Kunden oder von ihm beauftragte bzw. mit seiner Duldung tätigen Personen, Nichtbeachtung von Hersteller- und Betriebsanweisungen und natürliche Degradation durch Witterungs- oder sonstige Einflüsse. Batterien unterliegen keiner Gewährleistung und sind gemäß der Batterieverordnung nach Gebrauch ordnungs- und vorschriftsgemäß zu entsorgen, was Sol Energy24 „Daniel Rempe" auf Wunsch des Kunden, der Verbraucher ist, übernimmt.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">8.12</h3>
                            <p>Unbeschadet etwaiger separater Garantieversprechen, die in vielen Fällen seitens des Herstellers gegeben werden, und für die keinerlei Haftung von Sol Energy24 „Daniel Rempe" besteht, beträgt die Verjährungsfrist für Gewährleistungsansprüche bei Verträgen mit Verbrauchern zwei Jahre für Neuteile, und ein Jahr für gebrauchte Teile. Bei Unternehmern und juristischen Personen des öffentlichen Rechts beträgt die Verjährungsfrist einheitlich ein Jahr.</p>
                        </section>

                        {/* 9. Rücktrittsrecht */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">9. Rücktrittsrecht</h2>

                            <h3 className="text-base font-medium text-black mb-2">9.1</h3>
                            <p>Sol Energy24 „Daniel Rempe" ist berechtigt, vom Vertrag durch schriftliche Erklärung gegenüber dem Kunden zurückzutreten, wenn sich die Herstellerpreise zwischen Auftragsbestätigung (Vertragsschluss) gegenüber dem Kunden und der Lieferung vom Hersteller oder Zwischenhändler an Sol Energy24 „Daniel Rempe" so erhöht haben, dass Leistung und Gegenleistung nicht mehr in einem angemessenen Verhältnis zueinander stehen und Sol Energy24 „Daniel Rempe" das Festhalten am Vertrag unter objektiven Maßstäben und Berücksichtigung aller Umstände nicht mehr zugemutet werden kann.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">9.2</h3>
                            <p>Gleiches gilt für beide Vertragsparteien, wenn sich durch Lieferengpässe oder Störung von Lieferketten, die von Sol Energy24 „Daniel Rempe" nicht beeinflussbar und nicht zu verantworten sind, verbindliche oder voraussichtliche Liefertermine derart verzögern, dass ein Festhalten am Vertrag, der den Rücktritt erklärenden Partei nicht zumutbar ist.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">9.3</h3>
                            <p>Ein Rücktritt gemäß den vorstehenden Ziffern 9.1 und 9.2 begründet keine Schadensersatzansprüche der jeweils anderen Vertragspartei. Vielmehr erlöschen nur für beide Vertragsparteien die jeweils vertraglichen Verpflichtungen. Gegebenenfalls vom Kunden geleistete Anzahlungen sind zurückzuerstatten.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">9.4</h3>
                            <p>Vor einem Rücktritt werden beide Vertragsparteien ernsthaft versuchen, eine einvernehmliche Anpassung an die geänderten und von ihnen nicht beeinflussbaren Umstände zu vereinbaren, welche den Interessen beider Parteien Rechnung trägt.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">9.5</h3>
                            <p>Darüber hinaus steht Sol Energy24 „Daniel Rempe" ein Rücktrittsrecht vom Vertrag zu, sofern Dachaufbau, Dachkonstruktion, Dachstuhl oder Dachziegel den technischen Anforderungen der Photovoltaik-Anlage nicht genügen, nicht den Regeln der Technik entsprechen oder sonst nicht technisch einwandfrei sind, und insbesondere die statischen Voraussetzungen an die Montage der Anlage nicht erfüllt sind, und diese Mängel vom Kunden nicht innerhalb von längstens vier Wochen nach Auftragsannahme fachgerecht behoben wurden.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">9.6</h3>
                            <p>Im Falle der Ziffer 9.5 ist Sol Energy24 „Daniel Rempe" berechtigt, vom Kunden eine Schadenspauschale von 10% des Auftragswertes vom Kunden zu verlangen. Dem Kunden bleibt der Nachweis vorbehalten, dass Sol Energy24 „Daniel Rempe" kein oder ein geringerer Schaden entstanden ist. Dasselbe gilt, wenn der Kunde weniger als 10 Tage vor der Ausführung einen bestätigten Termin zur Durchführung der beauftragten Arbeiten aus Gründen absagt, die in der Sphäre des Kunden liegen.</p>
                        </section>

                        {/* 10. Softwarenutzung */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">10. Softwarenutzung</h2>
                            <p>Soweit im Lieferumfang Software enthalten ist, wird dem Kunden hieran ein nicht ausschließliches und nicht übertragbares Nutzungsrecht eingeräumt. Die Software und die dazugehörige Dokumentation werden ausschließlich zur Verwendung im Zusammenhang der gelieferten Gegenstände überlassen. Jede anderweitige Nutzung ist ebenso untersagt wie die Vervielfältigung, Überarbeitung und Übersetzung der Software sowie eine Umwandlung von dem Objektcode in den Quellcode zu anderen Zwecken, es sei denn es liegt eine Gestattung gemäß §69d UrhG vor.</p>
                        </section>

                        {/* 11. Datenschutz */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">11. Datenschutz</h2>

                            <h3 className="text-base font-medium text-black mb-2">11.1</h3>
                            <p>Die im Rahmen der Vertragsbeziehung mit dem Kunden erhobenen und verarbeiteten Daten werden von Sol Energy24 „Daniel Rempe" nur insoweit verwendet, als dies zur Durchführung des Vertrages erforderlich ist. Die Datenverarbeitung kann auch durch ein fremdes Unternehmen im Wege der Auftragsdatenverarbeitung erfolgen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">11.2</h3>
                            <p>Die Erhebung der Daten erfolgt ausnahmslos unter Berücksichtigung der Vorschriften der europäischen Datenschutzgrundverordnung (DSGVO) und des Bundesdatenschutzgesetzes (BDSG).</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">11.3</h3>
                            <p>Sol Energy24 „Daniel Rempe" ist berechtigt, die vom Kunden erhobenen Daten auch zur Versendung von Informationsmaterial an den Kunden zu nutzen. Der Kunde hat jederzeit das Recht, dieser Nutzung zu Marketingzwecken zu widersprechen. Keinesfalls wird Sol Energy24 „Daniel Rempe" die Daten an Dritte weitergeben. Die Weitergabe an Subunternehmen ist Sol Energy24 „Daniel Rempe" nur insoweit gestattet, als dies für die Durchführung des Auftrags erforderlich ist, und von Sol Energy24 „Daniel Rempe" die Subunternehmer auf die Einhaltung der geltenden datenschutzrechtlichen Vorschriften schriftlich verpflichtet wurden.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">11.4</h3>
                            <p>Nach Beendigung des Auftrags werden nicht mehr benötigte Daten gelöscht, soweit der Kunde die Datenlöschung verlangt. Die aus steuer- und handelsrechtlich weiter aufzubewahrenden Daten werden nach Ablauf der gesetzlichen Aufbewahrungspflichten gelöscht.</p>
                        </section>

                        {/* 12. Werbung und Referenz */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">12. Werbung und Referenz</h2>
                            <p>Der Kunde gestattet der Sol Energy24 „Daniel Rempe", die bei ihm installierte Anlage als Referenz zu benennen und Fotos hiervon zu Werbezwecke zu verwenden. Diese Gestattung kann jederzeit vom Kunden widerrufen werden.</p>
                        </section>

                        {/* 13. Widerrufsrecht */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">13. Widerrufsrecht</h2>
                            <p>Werden die Verträge zwischen dem Kunden und Sol Energy24 „Daniel Rempe" mittels Telekommunikationsmitteln abgeschlossen, und ist der Kunde Verbraucher, so steht ihm ein Widerrufsrecht zu. Die Einzelheiten richten sich nach der jeweiligen Widerrufsbelehrung, die dann Bestandteil des Vertrages ist und dem Kunden ausgehändigt wurde.</p>
                        </section>

                        {/* 14. Sonstiges */}
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">14. Sonstiges</h2>

                            <h3 className="text-base font-medium text-black mb-2">14.1</h3>
                            <p>Auf das Vertragsverhältnis findet ausschließlich das Recht der Bundesrepublik Deutschland Anwendung. Die gesetzlichen Vorschriften gelten ergänzend zu diesen AGB. Die Anwendung des Kollisionsrecht und des UN-Kaufrechts ist ausdrücklich ausgeschlossen. Die Vertragssprache ist deutsch. Sollte der Kunde seinen Sitz bei Vertragsschluss im Ausland haben, so bleibt die Anwendung zwingender Vorschriften in diesem Land unberührt.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">14.2</h3>
                            <p>Der ausschließliche Gerichtsstand bei Verträgen mit Unternehmern und juristischen Personen des öffentlichen Dienstes sowie bei Verbrauchern, die innerhalb der Bundesrepublik keinen allgemeinen Gerichtsstand haben, ist der Geschäftssitz von Sol Energy24 „Daniel Rempe". Bei Verträgen mit Verbrauchern, die in Deutschland ihren Wohnsitz haben, ist deren Wohnort Gerichtsstand.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">14.3</h3>
                            <p>Zuständig ist die Allgemeine Verbraucherschlichtungsstelle des Zentrums für Schlichtung e.V., Straßburger Str. 8, 77694 Kehl am Rhein. Sol Energy24 „Daniel Rempe" ist zu einer Teilnahme an Streitbeilegungsverfahren nicht bereit, und auch nicht verpflichtet. Wir sind jedoch bereit, im Falle von Streitigkeiten vor der Einleitung gerichtlicher Schritte freiwillig an einem Schlichtungsverfahren durch einen unabhängigen Mediator mit profunden Kenntnissen der Photovoltaik teilzunehmen, um nach Möglichkeit zu einer einvernehmlichen Lösung eines Streitfalls zu kommen, jedoch nur unter der Voraussetzung, dass der Kunde damit einverstanden ist, dass jede Vertragspartei die Kosten des Mediationsverfahrens zur Hälfte trägt.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">14.4</h3>
                            <p>Alle Nebenabreden, Zusätze und Änderungen eines Vertrages bedürfen zu ihrer Wirksamkeit der Schriftform. Dies gilt auch für einen Verzicht auf die Schriftform. Mündliche Abreden sind nur dann maßgebend, wenn sie unmittelbar danach schriftlich von beiden Vertragsparteien bestätigt werden. Die Mitarbeiter von Sol Energy24 „Daniel Rempe" und deren Erfüllungsgehilfen sind grundsätzlich nicht berechtigt, für Sol Energy24 „Daniel Rempe" Zusagen zu machen, die nicht dem erteilten Auftrag entsprechen.</p>

                            <h3 className="text-base font-medium text-black mb-2 mt-4">14.5</h3>
                            <p>Sollten einzelne oder mehrere Klauseln in diesen Bedingungen unwirksam sein oder werden, so wird dadurch die Wirksamkeit der übrigen Bedingungen nicht berührt.</p>
                        </section>

                        <p className="text-sm text-black mt-8">Stand: November 2026</p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
