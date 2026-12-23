import Link from 'next/link';
import { AgenturVermerk } from '@/components/agentur-vermerk';
import { ORTE } from '@/config/orte';

export function FooterUI({ kontakt }: { kontakt: any }) {
    return (
        <footer className="bg-navy-deep text-white py-12 border-t border-white/10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="font-heading text-xl font-bold mb-4 text-amber">Sol-Energy24</h3>
                        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                            Photovoltaik, Speicher, Wärmepumpe und Klimatechnik aus Dormagen. Wir begleiten dich von der Planung bis zur Installation.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-heading font-bold mb-4 text-amber">Links</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="/" className="hover:text-white transition-colors">Startseite</Link></li>
                            <li><Link href="/konfigurator" className="hover:text-white transition-colors">Energie-Check</Link></li>
                            <li><Link href="/leistungen" className="hover:text-white transition-colors">Leistungen</Link></li>
                            <li><Link href="/gewerbe" className="hover:text-white transition-colors">Gewerbe</Link></li>
                            <li><Link href="/foerderung" className="hover:text-white transition-colors">Förderung</Link></li>
                            <li><Link href="/ueber-uns" className="hover:text-white transition-colors">Über uns</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-heading font-bold mb-4 text-amber">Photovoltaik in</h4>
                        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/60">
                            {ORTE.map((o) => (
                                <li key={o.slug}><Link href={`/photovoltaik/${o.slug}`} className="hover:text-white transition-colors">{o.name}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-heading font-bold mb-4 text-amber">Kontakt</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><a href={`mailto:${kontakt.email}`} className="hover:text-white transition-colors">{kontakt.email}</a></li>
                            <li><a href={kontakt.phoneHref} className="hover:text-white transition-colors">{kontakt.phone}</a></li>
                            <li className="pt-2">{kontakt.street}<br />{kontakt.city}</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/70">
                    <p>&copy; {new Date().getFullYear()} Sol-Energy24. Alle Rechte vorbehalten.</p>
                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-4 md:mt-0">
                        <Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link>
                        <Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
                        <Link href="/agb" className="hover:text-white transition-colors">AGB</Link>
                        <Link href="/barrierefreiheit" className="hover:text-white transition-colors">Barrierefreiheit</Link>
                    </div>
                </div>
                {/* pb-20 auf dem Handy: Die feste Leiste „Energie-Check starten“ (StickyMobileCta) deckt sonst das Seitenende ab. */}
                <div className="mt-6 flex justify-center pb-20 md:justify-end md:pb-0 text-xs text-white/70">
                    <AgenturVermerk className="hover:text-white" />
                </div>
            </div>
        </footer>
    );
}
