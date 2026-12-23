'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { SITE } from '@/config/site';

/**
 * Erscheint auf kleinen Bildschirmen, sobald der Hero aus dem Blick ist.
 * Auf dem Desktop nicht — dort steht der CTA im Header.
 */
export function StickyMobileCta() {
    const [sichtbar, setSichtbar] = useState(false);

    useEffect(() => {
        function beiScroll() {
            setSichtbar(window.scrollY > window.innerHeight * 0.8);
        }
        beiScroll();
        window.addEventListener('scroll', beiScroll, { passive: true });
        return () => window.removeEventListener('scroll', beiScroll);
    }, []);

    return (
        <div
            className={[
                'fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(15,40,80,0.12)] bg-white/95 backdrop-blur-md transition-transform md:hidden',
                'pb-[env(safe-area-inset-bottom)]',
                sichtbar ? 'translate-y-0' : 'translate-y-full',
            ].join(' ')}
        >
            <div className="flex items-center gap-3 px-3 py-2.5">
                <a
                    href={SITE.telefonHref}
                    data-cta="sticky_telefon"
                    aria-label={`Anrufen: ${SITE.telefon}`}
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[0.5rem] border-2 border-navy/15 text-navy"
                >
                    <Phone className="h-5 w-5" aria-hidden />
                </a>
                <Link
                    href="/konfigurator"
                    data-cta="sticky_mobil"
                    className="btn-premium flex h-12 flex-1 items-center justify-center gap-2 rounded-[0.5rem] text-sm font-bold"
                >
                    Energie-Check starten <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </div>
    );
}
