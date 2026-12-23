'use client';

import { useEffect, useRef, type Ref } from 'react';
import { HONIGFALLE_FELD, ZEITFALLE_FELD } from '@/lib/eingangs-falle';

/**
 * Die beiden unsichtbaren Fallen für die Anfrage-Formulare
 * (`src/lib/eingangs-falle.ts`, Prüfung in den Routen /api/submit und
 * /api/bestpreis). Verwendung:
 *
 *   const { honigRef, felder } = useEingangsFalle();
 *   …
 *   <Honigfeld inputRef={honigRef} />         // irgendwo im Formular
 *   …
 *   body: JSON.stringify({ …, ...felder() })  // erst im Absende-Handler
 *
 * Die Zeitfalle misst ab dem Moment, in dem das Formular im Browser steht.
 */
export function useEingangsFalle() {
    const honigRef = useRef<HTMLInputElement>(null);
    const bereitSeit = useRef(0);

    useEffect(() => {
        bereitSeit.current = Date.now();
    }, []);

    function felder() {
        return {
            [HONIGFALLE_FELD]: honigRef.current?.value ?? '',
            [ZEITFALLE_FELD]: bereitSeit.current,
        };
    }

    return { honigRef, felder };
}

/**
 * Für Menschen unsichtbar und nicht erreichbar (kein Fokus, vor Hilfsmitteln
 * verborgen), für Programme ein normales Textfeld. Der Feldname ist absichtlich
 * keiner, den Autofill oder Passwortmanager ausfüllen.
 */
export function Honigfeld({ inputRef }: { inputRef: Ref<HTMLInputElement> }) {
    return (
        <div
            aria-hidden="true"
            style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}
        >
            <input ref={inputRef} type="text" name={HONIGFALLE_FELD} defaultValue="" tabIndex={-1} autoComplete="off" />
        </div>
    );
}
