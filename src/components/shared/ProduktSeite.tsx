import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';

import Header from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { Erklaerung, type ErklaerungProps } from '@/components/shared/Erklaerung';
import { KiZeichen } from '@/components/shared/KiZeichen';
import { SITE } from '@/config/site';

/**
 * Gerüst der Produktseiten: Produkt groß, vier Daten, kurze Erklärung mit Vorteilen,
 * ein Bild mit drei Gründen für unser Produkt, ein Angebot, Wege zu den anderen Produkten. Mehr nicht.
 */
const PRODUKTE = [
    { name: 'Solarmodule', href: '/produkte/module', text: 'Strom vom eigenen Dach' },
    { name: 'Stromspeicher', href: '/produkte/speicher', text: 'Solarstrom auch am Abend' },
    { name: 'Wechselrichter', href: '/produkte/wechselrichter', text: 'Macht den Strom im Haus nutzbar' },
    { name: 'Wallbox', href: '/produkte/wallbox', text: 'Das Auto mit Sonne laden' },
    { name: 'Wärmepumpe', href: '/leistungen/waermepumpe', text: 'Heizen mit Luft und Strom' },
    { name: 'Klimaanlage', href: '/leistungen/klimaanlage', text: 'Kühlen, wenn die Sonne scheint' },
];

export interface ProduktSeiteProps {
    name: string;
    href: string;
    /** Einstieg in den Energie-Check mit Vorauswahl. */
    start?: 'waermepumpe' | 'klima';
    titel: string;
    einleitung: string;
    /** Produkt auf weißem Grund, oder mit `foto` ein Bild mit Umgebung (füllt die Fläche). */
    produktbild: { src: string; alt: string; foto?: boolean; ki?: boolean };
    daten: { label: string; wert: string }[];
    /** Was ist das Produkt, und was bringt es? */
    erklaerung: ErklaerungProps;
    /** Eigener Abschnitt nach der Erklärung, z. B. ein Rechner. */
    rechner?: ReactNode;
    bild: { src: string; alt: string; ki?: boolean };
    gruendeTitel: string;
    gruende: { titel: string; text: string }[];
    /** Weitere technische Daten, zum Aufklappen. */
    mehrDaten?: { label: string; wert: string }[];
    angebot: { titel: string; text: ReactNode; fussnote?: string };
}

const KNOPF =
    'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[0.5rem] bg-amber px-6 font-bold text-[#1a2332] transition-colors hover:bg-[#f0b03c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy';

/** Der Schatten im Foto endet am Bildrand mit einer Kante: seitlich und unten weich auslaufen lassen. */
const AUSLAUF = {
    maskImage: 'linear-gradient(to right, transparent, #000 22%, #000 78%, transparent), linear-gradient(to top, transparent, #000 7%)',
    maskComposite: 'intersect',
};

export function ProduktSeite(p: ProduktSeiteProps) {
    const check = p.start ? `/konfigurator?start=${p.start}` : '/konfigurator';
    return (
        <div className="flex min-h-screen flex-col bg-white font-sans">
            <Header />
            <main id="inhalt" className="flex-grow pt-20">
                <section className="mx-auto max-w-6xl px-5 pb-12 pt-6 md:pb-16 md:pt-10">
                    <Breadcrumb items={[{ label: 'Produkte', href: '/#produkte' }, { label: p.name }]} />

                    <div className="mt-6 grid items-center gap-6 md:grid-cols-2 md:gap-12">
                        <div>
                            <h1 className="text-balance text-4xl font-bold text-navy md:text-5xl lg:text-6xl">{p.titel}</h1>
                            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-steel">{p.einleitung}</p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                                <Link href={check} data-cta="produkt_hero" className={KNOPF}>
                                    Energie-Check starten
                                    <ArrowRight className="h-5 w-5" aria-hidden />
                                </Link>
                                <a href={SITE.telefonHref} className="inline-flex min-h-12 items-center justify-center gap-2 font-semibold text-navy underline-offset-4 hover:underline">
                                    <Phone className="h-4 w-4" aria-hidden />
                                    {SITE.telefon}
                                </a>
                            </div>
                        </div>
                        <div className={`relative mx-auto aspect-square w-full md:max-w-none ${p.produktbild.foto ? 'overflow-hidden rounded-[0.5rem]' : 'max-w-[20rem]'}`}>
                            <Image
                                src={p.produktbild.src}
                                alt={p.produktbild.alt}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className={p.produktbild.foto ? 'object-cover' : 'object-contain'}
                                style={p.produktbild.foto ? undefined : AUSLAUF}
                            />
                            {p.produktbild.ki && <KiZeichen className="absolute bottom-3 right-3" />}
                        </div>
                    </div>

                    <dl className="mt-10 grid grid-cols-2 gap-x-8 border-t border-navy/15 md:mt-14 md:grid-cols-4">
                        {p.daten.map((d) => (
                            <div key={d.label} className="flex flex-col pt-5">
                                <dt className="text-sm text-steel">{d.label}</dt>
                                <dd className="mt-1 text-lg font-semibold text-navy md:text-xl">{d.wert}</dd>
                            </div>
                        ))}
                    </dl>

                    {p.mehrDaten && (
                        <details className="group mt-8 border-t border-navy/15">
                            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between py-3 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                                Alle technischen Daten
                                <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden />
                            </summary>
                            <dl className="grid gap-x-12 pb-2 md:grid-cols-2">
                                {p.mehrDaten.map((d) => (
                                    <div key={d.label} className="flex justify-between gap-6 border-t border-navy/10 py-3">
                                        <dt className="text-steel">{d.label}</dt>
                                        <dd className="text-right font-medium text-navy">{d.wert}</dd>
                                    </div>
                                ))}
                            </dl>
                        </details>
                    )}
                </section>

                <Erklaerung {...p.erklaerung} />
                {p.rechner}

                <section className={p.rechner ? 'section-pearl' : 'bg-white'}>
                    <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:gap-16 md:py-24">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[0.5rem] md:aspect-square">
                            <Image src={p.bild.src} alt={p.bild.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                            {p.bild.ki && <KiZeichen className="absolute bottom-3 right-3" />}
                        </div>
                        <div>
                            <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">{p.gruendeTitel}</h2>
                            <div className="mt-8 space-y-7">
                                {p.gruende.map((g) => (
                                    <div key={g.titel}>
                                        <h3 className="text-lg font-semibold text-navy">{g.titel}</h3>
                                        <p className="mt-1.5 max-w-md leading-relaxed text-steel">{g.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-navy-deep text-white">
                    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:flex-row md:items-center md:justify-between md:py-20">
                        <div className="max-w-xl">
                            <h2 className="text-balance text-3xl font-bold md:text-4xl">{p.angebot.titel}</h2>
                            <p className="mt-4 text-lg leading-relaxed text-white/85">{p.angebot.text}</p>
                            {p.angebot.fussnote && <p className="mt-3 text-sm text-white/70">{p.angebot.fussnote}</p>}
                        </div>
                        <Link href={check} data-cta="produkt_angebot" className={`${KNOPF} shrink-0 focus-visible:outline-white`}>
                            Energie-Check starten
                            <ArrowRight className="h-5 w-5" aria-hidden />
                        </Link>
                    </div>
                </section>

                <nav aria-label="Weitere Produkte" className="mx-auto max-w-6xl px-5 py-14 md:py-20">
                    <h2 className="text-2xl font-bold text-navy">Passt dazu</h2>
                    <ul className="mt-5 divide-y divide-navy/15 border-y border-navy/15">
                        {PRODUKTE.filter((x) => x.href !== p.href).map((x) => (
                            <li key={x.href}>
                                <Link href={x.href} className="group flex min-h-16 items-center gap-4 py-3 text-navy">
                                    <span className="text-lg font-semibold underline-offset-4 group-hover:underline sm:w-52">{x.name}</span>
                                    <span className="hidden text-steel sm:block">{x.text}</span>
                                    <ArrowRight className="ml-auto h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </main>
            <Footer />
        </div>
    );
}
