import { EINZUGSGEBIET } from '@/config/site';

export interface Gebietstreffer {
    ort: string;
    kern: boolean;
}

/** Längster passender Präfix gewinnt — 4153 schlägt 415. */
export function gebiet(plz: string): Gebietstreffer | null {
    if (!/^\d{5}$/.test(plz)) return null;

    const treffer = EINZUGSGEBIET
        .filter((e) => plz.startsWith(e.prefix))
        .sort((a, b) => b.prefix.length - a.prefix.length)[0];

    return treffer ? { ort: treffer.ort, kern: treffer.kern } : null;
}

/** Grobe Nähe: NRW-PLZ beginnen mit 4 oder 5. */
export function inNrw(plz: string): boolean {
    return /^[45]\d{4}$/.test(plz);
}
