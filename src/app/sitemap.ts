import type { MetadataRoute } from 'next';
import { ORTE } from '@/config/orte';
import { SITE } from '@/config/site';

/**
 * Alle öffentlichen Seiten. Neue Seite → hier eintragen.
 * Ausgenommen: /konfigurator/danke (nicht indexierbar).
 */
const BASIS = SITE.url; // Domain nur in src/config/site.ts pflegen

const SEITEN: { pfad: string; prioritaet: number; frequenz: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { pfad: '/', prioritaet: 1, frequenz: 'weekly' },
    { pfad: '/konfigurator', prioritaet: 0.9, frequenz: 'monthly' },
    { pfad: '/leistungen', prioritaet: 0.8, frequenz: 'monthly' },
    { pfad: '/leistungen/waermepumpe', prioritaet: 0.8, frequenz: 'monthly' },
    { pfad: '/leistungen/klimaanlage', prioritaet: 0.8, frequenz: 'monthly' },
    { pfad: '/foerderung', prioritaet: 0.7, frequenz: 'monthly' },
    { pfad: '/ueber-uns', prioritaet: 0.6, frequenz: 'yearly' },
    { pfad: '/gewerbe', prioritaet: 0.6, frequenz: 'monthly' },
    { pfad: '/produkte/module', prioritaet: 0.5, frequenz: 'yearly' },
    { pfad: '/produkte/speicher', prioritaet: 0.5, frequenz: 'yearly' },
    { pfad: '/produkte/wechselrichter', prioritaet: 0.5, frequenz: 'yearly' },
    { pfad: '/produkte/wallbox', prioritaet: 0.5, frequenz: 'yearly' },
    ...ORTE.map((o) => ({ pfad: `/photovoltaik/${o.slug}`, prioritaet: 0.7, frequenz: 'monthly' as const })),
    { pfad: '/impressum', prioritaet: 0.3, frequenz: 'yearly' },
    { pfad: '/datenschutz', prioritaet: 0.3, frequenz: 'yearly' },
    { pfad: '/agb', prioritaet: 0.3, frequenz: 'yearly' },
    { pfad: '/barrierefreiheit', prioritaet: 0.3, frequenz: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const jetzt = new Date();
    return SEITEN.map(({ pfad, prioritaet, frequenz }) => ({
        url: `${BASIS}${pfad}`,
        lastModified: jetzt,
        changeFrequency: frequenz,
        priority: prioritaet,
    }));
}
