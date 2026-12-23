'use client';

import { useEffect } from 'react';
import { track } from '@/lib/tracking';

/**
 * Zählt jeden Klick auf einen Energie-Check-CTA und jeden Telefonklick — an
 * einer Stelle statt an jedem Link.
 *
 * Der Grund: Beim ersten Messen fehlte ausgerechnet der Header-CTA, weil dort
 * niemand einen Handler angehängt hatte. Ein zentraler Listener kann das nicht
 * passieren; auch ein Link, der morgen dazukommt, wird gezählt.
 *
 * Die Position kommt aus `data-cta`, sonst aus der nächsten Sektion — damit
 * auswertbar ist, welche Stelle im Seitenverlauf trägt.
 */
export function CtaTracker() {
    useEffect(() => {
        function beiKlick(ereignis: MouseEvent) {
            const ziel = ereignis.target as HTMLElement | null;
            const link = ziel?.closest?.('a');
            if (!link) return;

            const href = link.getAttribute('href') ?? '';

            if (href.startsWith('tel:')) {
                track('cta_click', { art: 'telefon', position: position(link) });
                return;
            }

            if (href.startsWith('/konfigurator')) {
                const start = new URLSearchParams(href.split('?')[1] ?? '').get('start');
                track('cta_click', {
                    art: 'energie_check',
                    position: position(link),
                    einstieg: start ?? 'pv',
                });
            }
        }

        document.addEventListener('click', beiKlick, { capture: true });
        return () => document.removeEventListener('click', beiKlick, { capture: true });
    }, []);

    return null;
}

function position(link: HTMLElement): string {
    const eigen = link.getAttribute('data-cta');
    if (eigen) return eigen;

    const sektion = link.closest('section, header, footer');
    if (sektion?.id) return sektion.id;
    if (sektion?.tagName === 'HEADER') return 'header';
    if (sektion?.tagName === 'FOOTER') return 'footer';
    return 'unbenannt';
}
