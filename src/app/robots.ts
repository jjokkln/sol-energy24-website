import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

/**
 * robots.txt: alles erlaubt außer den API-Routen, Verweis auf die Sitemap.
 * Die Adresse kommt aus `SITE.url`. Beim Domainumzug dort ändern, hier nichts.
 */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
        sitemap: `${SITE.url}/sitemap.xml`,
    };
}
