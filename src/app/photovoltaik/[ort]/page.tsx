import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, MapPin } from 'lucide-react';
import { GewerkSeite } from '@/components/gewerke/GewerkSeite';
import { ORTE, ortNachSlug } from '@/config/orte';
import { SITE } from '@/config/site';

/** Nur die Orte aus der Liste, alles andere ist 404. */
export const dynamicParams = false;

export function generateStaticParams() {
    return ORTE.map((o) => ({ ort: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ ort: string }> }): Promise<Metadata> {
    const ort = ortNachSlug((await params).ort);
    if (!ort) return {};
    return {
        title: `Photovoltaik in ${ort.name} | Solaranlage vom Fachbetrieb | ${SITE.firma}`,
        description: `Solaranlage für dein Haus in ${ort.name}: geplant für dein Dach, montiert mit eigenem Team aus ${SITE.ort}. Speicher, Wallbox und Wärmepumpe aus einer Hand. Ergebnis in 2 Minuten im Energie-Check.`,
        alternates: { canonical: `${SITE.url}/photovoltaik/${ort.slug}` },
    };
}

export default async function OrtSeite({ params }: { params: Promise<{ ort: string }> }) {
    const ort = ortNachSlug((await params).ort);
    if (!ort) notFound();

    const nachbarn = ort.nachbarn.map(ortNachSlug).filter((o) => o !== undefined);
    const heimat = ort.slug === 'dormagen';

    return (
        <GewerkSeite
            eyebrow={`Photovoltaik in ${ort.name}`}
            titel={heimat ? `Solaranlage in ${ort.name}, vom Betrieb aus deiner Stadt` : `Solaranlage in ${ort.name}, geplant und montiert aus ${SITE.ort}`}
            einleitung={ort.einleitung}
            ctaText="Energie-Check starten"
            bild={{ src: '/hero-solarhaus.jpg', alt: `Einfamilienhaus mit Solaranlage auf dem Dach, Symbolbild für ${ort.name}`, ki: true }}
            punkte={[
                ort.lage,
                {
                    titel: 'Erst das Ergebnis, dann das Angebot',
                    text: 'Im Energie-Check siehst du in zwei Minuten, was eine Anlage auf deinem Dach erzeugt und spart. Danach kommen wir zur Besichtigung und nennen dir einen Festpreis.',
                },
                ort.haus,
                {
                    titel: '0 % Mehrwertsteuer und Förderung',
                    text: 'Für Photovoltaik und Speicher auf Wohngebäuden zahlst du seit 2023 keine Mehrwertsteuer. Welche Förderungen außerdem für dich infrage kommen, prüfen wir im Gespräch mit dir.',
                },
            ]}
            zusammenspiel={{
                titel: 'Photovoltaik, Speicher, Wallbox und Wärmepumpe zusammen geplant',
                text: 'Eine Solaranlage rechnet sich am besten, wenn möglichst viel Strom im Haus bleibt. Deshalb planen wir Speicher, Wallbox und Wärmepumpe gleich mit, auch wenn du sie erst später einbaust.',
            }}
            extra={
                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div>
                        <h2 className="font-heading flex items-center gap-2 text-lg font-bold text-navy">
                            <MapPin className="h-4 w-4 text-amber" aria-hidden />
                            Wir arbeiten in ganz {ort.name}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-steel">
                            Unter anderem in {ort.stadtteile.slice(0, -1).join(', ')} und {ort.stadtteile.at(-1)}.
                        </p>
                    </div>
                    <div>
                        <h2 className="font-heading text-lg font-bold text-navy">Auch in der Nähe</h2>
                        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                            {nachbarn.map((n) => (
                                <li key={n.slug}>
                                    <Link href={`/photovoltaik/${n.slug}`} className="text-navy underline decoration-amber underline-offset-4 hover:text-amber-ink">
                                        Photovoltaik in {n.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link href="/foerderung" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy hover:text-amber-ink">
                            Alle Förderungen im Überblick <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                    </div>
                </div>
            }
        />
    );
}
