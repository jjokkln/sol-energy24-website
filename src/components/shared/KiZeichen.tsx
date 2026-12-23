/**
 * Kennzeichnung eines vollständig KI-erzeugten Bildes nach Art. 50 EU AI Act.
 *
 * Nur das offizielle EU-Zeichen, unverändert. Kein Kasten, kein Rahmen — einzig
 * ein Schlagschatten, damit die weiße Fassung auf hellem Himmel sichtbar
 * bleibt. 28 px Höhe, darunter wird die Bildschrift unleserlich.
 * Die maschinenlesbare Markierung (IPTC `trainedAlgorithmicMedia`) steckt in
 * der Bilddatei selbst.
 */
const HOEHE = 28;
const VERHAELTNIS = 1789.84 / 566.93;

export function KiZeichen({ className = '' }: { className?: string }) {
    return (
        <span className={`pointer-events-none inline-flex drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] ${className}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src="/assets/ai/ai-label-generated-white.svg"
                alt="EU-Kennzeichen für vollständig mit KI erzeugte Inhalte"
                width={Math.round(HOEHE * VERHAELTNIS)}
                height={HOEHE}
                className="block h-7 w-auto"
            />
        </span>
    );
}
