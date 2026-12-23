/**
 * Ein Ausgang für alle Conversion-Events des Energie-Checks. Sie landen nur in
 * einem Array im Arbeitsspeicher des Browsers (`dataLayer`), niemand liest es
 * und nichts verlässt die Seite. Wer eine Messung anschließt, braucht vorher
 * Einwilligung, Cookie-Banner und einen Eintrag in der Datenschutzerklärung.
 */
declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
    }
}


export type TrackingEvent =
    | 'cta_click'
    | 'wizard_start'
    | 'wizard_step'
    | 'crosssell_shown'
    | 'crosssell_accepted'
    | 'wizard_abandon'
    | 'result_shown'
    | 'lead_submit'
    | 'bestpreis_upload'
    | 'calculator_handoff';

type Props = Record<string, string | number | boolean | string[] | null | undefined>;

export function track(event: TrackingEvent, props: Props = {}) {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event, ...props });
}

/**
 * Feuert ein Event genau einmal pro Seitenaufruf. Für `crosssell_shown` und
 * `result_shown`, die sonst bei jedem Re-Render erneut zählen würden.
 */
const bereitsGefeuert = new Set<string>();

export function trackEinmal(event: TrackingEvent, schluessel: string, props: Props = {}) {
    const id = `${event}:${schluessel}`;
    if (bereitsGefeuert.has(id)) return;
    bereitsGefeuert.add(id);
    track(event, props);
}
