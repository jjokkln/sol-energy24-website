import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Impressum | Sol-Energy24',
    description: 'Impressum der Sol-Energy24 – Inhaber Daniel Rempe, Dormagen.',
};

import { SITE } from '@/config/site';

export default function ImpressumPage() {
    const impressum = {
        companyName: "Sol-Energy24",
        owner: "Daniel Rempe",
        street: SITE.strasse,
        city: `${SITE.plz} ${SITE.ort}`,
        phone: SITE.telefon,
        email: SITE.email,
        chamber: "IHK Mittlerer Niederrhein\nNordwall 39\n47798 Krefeld"
    };

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-28 pb-20">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h1 className="text-4xl font-bold text-black mb-10">Impressum</h1>

                    <div className="space-y-8 text-black leading-relaxed">
                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">Angaben gemäß § 5 DDG</h2>
                            <p>
                                {impressum.companyName}<br />
                                Einzelunternehmen<br />
                                Inhaber: {impressum.owner}<br />
                                {impressum.street}<br />
                                {impressum.city}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">Kontakt</h2>
                            <p>
                                Telefon: {impressum.phone}<br />
                                E-Mail: <a href={`mailto:${impressum.email}`} className="text-sky-700 hover:underline">{impressum.email}</a>
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">Kammerzugehörigkeit</h2>
                            <p className="whitespace-pre-line">
                                {impressum.chamber}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">Streitschlichtung</h2>
                            <p>
                                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                                Verbraucherschlichtungsstelle teilzunehmen.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">Haftung für Inhalte</h2>
                            <p>
                                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den
                                allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
                                verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen
                                zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">Haftung für Links</h2>
                            <p>
                                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben.
                                Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der
                                verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold text-black mb-3">Urheberrecht</h2>
                            <p>
                                Die auf dieser Website veröffentlichten Texte, Bilder, Grafiken und sonstigen Inhalte unterliegen,
                                soweit urheberrechtlich geschützt, dem deutschen Urheberrecht. Jede Nutzung außerhalb der
                                gesetzlichen Schranken des Urheberrechts bedarf der Zustimmung des jeweiligen Rechteinhabers.
                                Soweit Inhalte Dritter verwendet werden, werden deren Rechte beachtet.
                            </p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
