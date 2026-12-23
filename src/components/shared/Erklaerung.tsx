import { Check } from 'lucide-react';

/** Was ist das Produkt, und was bringt es: zwei, drei Sätze, dann Stichpunkte. */
export interface ErklaerungProps {
    frage: string;
    antwort: string;
    vorteileTitel: string;
    vorteile: { stark: string; text: string }[];
    vergleich?: { spalten: [string, string]; zeilen: { thema: string; neu: string; alt: string }[] };
    fussnote?: string;
}

export function Erklaerung({ frage, antwort, vorteileTitel, vorteile, vergleich, fussnote }: ErklaerungProps) {
    return (
        <section className="section-pearl">
            <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
                <div className="grid gap-10 md:grid-cols-2 md:gap-16">
                    <div>
                        <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">{frage}</h2>
                        <p className="mt-5 max-w-prose text-lg leading-relaxed text-steel">{antwort}</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-navy">{vorteileTitel}</h3>
                        <ul className="mt-4 space-y-3.5">
                            {vorteile.map((v) => (
                                <li key={v.stark} className="flex gap-3 leading-relaxed text-steel">
                                    <Check className="mt-1 h-5 w-5 shrink-0 text-amber-ink" aria-hidden />
                                    <span>
                                        <strong className="font-semibold text-navy">{v.stark}</strong> {v.text}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {vergleich && (
                    <table className="mt-12 w-full table-fixed border-collapse text-left text-sm md:text-base">
                        <caption className="sr-only">{`Vergleich: ${vergleich.spalten.join(' und ')}`}</caption>
                        <thead>
                            <tr className="border-b-2 border-navy/20 align-bottom text-navy">
                                <th scope="col" className="w-[30%] py-3 pr-3 font-normal"><span className="sr-only">Merkmal</span></th>
                                <th scope="col" className="py-3 pr-3 font-bold">{vergleich.spalten[0]}</th>
                                <th scope="col" className="py-3 font-bold">{vergleich.spalten[1]}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {vergleich.zeilen.map((z) => (
                                <tr key={z.thema} className="border-b border-navy/15 align-top">
                                    <th scope="row" className="hyphens-auto py-3 pr-3 font-normal text-steel">{z.thema}</th>
                                    <td className="hyphens-auto py-3 pr-3 font-semibold text-navy">{z.neu}</td>
                                    <td className="hyphens-auto py-3 text-steel">{z.alt}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {fussnote && <p className="mt-5 max-w-3xl text-sm leading-relaxed text-steel">{fussnote}</p>}
            </div>
        </section>
    );
}
