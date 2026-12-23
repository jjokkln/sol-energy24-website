/**
 * Anfrage als Aufgabe in MeisterTask (Projektverwaltung von Sol-Energy24),
 * zusätzlich zur Mail: Eine Anfrage soll nicht nur im Postfach liegen, sondern
 * als Karte in der Spalte „Neue Anfragen“.
 *
 * Reine Funktionen mit austauschbarem `fetch`, ohne Umgebung und ohne
 * `server-only`, damit die Tests nichts ins Netz schicken
 * (`tests/meistertask.test.ts`). Die Umgebung liest `umgebung.ts`.
 *
 * API (developers.meistertask.com, Stand 2026-11-09):
 *   POST https://www.meistertask.com/api/sections/{spalte}/tasks   JSON { name, notes, label_ids }
 *   POST https://www.meistertask.com/api/tasks/{id}/attachments     multipart, Feld `local` (Datei), `name`
 *   Anmeldung: `Authorization: Bearer <persönliches Zugangstoken>` mit dem Recht `meistertask`.
 *
 * Die Notiz einer Aufgabe wird als Markdown dargestellt, der Text kommt vom
 * Besucher: Link- und HTML-Zeichen werden deshalb entschärft, sonst ließe sich
 * über das Formular ein beliebiger Link in der Aufgabenliste setzen.
 */
import { artVon, kopfzeile, namenVon, zeilenVon, type LeadDaten } from '../mail/inhalt';

export const MEISTERTASK_API = 'https://www.meistertask.com/api';

/** Zeitlimit für das Anlegen der Aufgabe. */
export const AUFGABE_ZEITLIMIT_MS = 8000;
/** Der Anhang ist bis zu 4 MB groß und darf etwas länger brauchen. */
export const ANHANG_ZEITLIMIT_MS = 10000;

export type MeistertaskEinstellung = {
    /** Persönliches Zugangstoken aus dem Konto von Sol-Energy24. */
    token: string;
    /** Kennung der Spalte (Section), in der neue Anfragen landen. Nur Ziffern. */
    spalte: string;
    /** Label je Strecke (`energie-check`, `gewerbe`, `bestpreis`), optional. */
    labels: Record<string, number>;
};

export type AufgabeErgebnis = {
    /** Die Aufgabe steht in MeisterTask. */
    angelegt: boolean;
    /** Das hochgeladene Angebot hängt an der Aufgabe. */
    anhang: boolean;
};

/** Entschärft Markdown-Links und HTML in einem Wert, lässt Adressen und Zahlen lesbar. */
export function ohneMarkdown(wert: string): string {
    return wert.replace(/[[\]<>`]/g, (zeichen) => `\\${zeichen}`);
}

/** Name und Notiz der Aufgabe. Die Zeilen sind dieselben wie in der Mail an Sol-Energy24. */
export function aufgabeAus(
    lead: LeadDaten,
    ctx: { id: string; eingang: Date; anhang?: string | null },
): { name: string; notes: string } {
    const plz = typeof lead.plz === 'string' && /^\d{5}$/.test(lead.plz.trim()) ? lead.plz.trim() : '';
    const name = kopfzeile(`${artVon(lead)}: ${namenVon(lead)}${plz ? `, ${plz}` : ''}`);

    const zeilen = zeilenVon(lead, { id: ctx.id, eingang: ctx.eingang, angehaengt: ctx.anhang })
        // Die Mail schreibt „als Anhang dieser Mail“. Hier hängt die Datei an der Aufgabe.
        .filter(([feld]) => feld !== 'Hochgeladenes Angebot');
    if (ctx.anhang) {
        zeilen.splice(zeilen.length - 2, 0, [
            'Hochgeladenes Angebot',
            `${ctx.anhang} (Anhang dieser Aufgabe; fehlt er, hängt die Datei an der E-Mail)`,
        ]);
    }

    const notes =
        'Neue Anfrage über die Website\n\n' +
        zeilen.map(([feld, wert]) => `- ${feld}: ${ohneMarkdown(wert).replace(/\n/g, '\n  ')}`).join('\n');
    return { name, notes };
}

function logGrund(fehler: unknown): string {
    const roh = fehler instanceof Error ? fehler.message : String(fehler);
    return roh.replace(/[^\s<>"']+@[^\s<>"']+/g, '[Adresse]').replace(/\s+/g, ' ').slice(0, 160);
}

/**
 * Legt die Aufgabe an und hängt, wenn vorhanden, das Angebot an. Wirft nie: Ein
 * Fehler wird zu einer Logzeile ohne Namen und Adressen. Schlägt nur der Anhang
 * fehl, bleibt die Aufgabe bestehen (`angelegt: true, anhang: false`).
 */
export async function meistertaskAnlegen(p: {
    einstellung: MeistertaskEinstellung;
    lead: LeadDaten;
    id: string;
    eingang?: Date;
    anhang?: { dateiname: string; inhalt: string } | null;
    abruf?: typeof fetch;
    log?: Pick<Console, 'warn' | 'error' | 'info'>;
    zeitlimitMs?: number;
}): Promise<AufgabeErgebnis> {
    const log = p.log ?? console;
    const abruf = p.abruf ?? fetch;
    const vorgang = p.id.replace(/[^0-9a-zA-Z]/g, '').slice(0, 8).toUpperCase();
    const ergebnis: AufgabeErgebnis = { angelegt: false, anhang: false };
    const kopf = { Authorization: `Bearer ${p.einstellung.token}` };

    let aufgabeId: number | string | null = null;
    try {
        const { name, notes } = aufgabeAus(p.lead, {
            id: p.id,
            eingang: p.eingang ?? new Date(),
            anhang: p.anhang?.dateiname,
        });
        const typ = typeof p.lead.typ === 'string' ? p.lead.typ : '';
        const label = p.einstellung.labels[typ];
        const antwort = await abruf(`${MEISTERTASK_API}/sections/${p.einstellung.spalte}/tasks`, {
            method: 'POST',
            headers: { ...kopf, 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, notes, ...(label ? { label_ids: [label] } : {}) }),
            signal: AbortSignal.timeout(p.zeitlimitMs ?? AUFGABE_ZEITLIMIT_MS),
        });
        const daten = (await antwort.json().catch(() => null)) as { id?: number | string } | null;
        if (!antwort.ok || !daten?.id) {
            throw new Error(`MeisterTask ${antwort.status}${daten?.id ? '' : ', keine Aufgabe zurück'}`);
        }
        aufgabeId = daten.id;
        ergebnis.angelegt = true;
        log.info(`[meistertask] ${vorgang}: Aufgabe angelegt (${aufgabeId})`);
    } catch (fehler) {
        log.error(`[meistertask] ${vorgang}: Aufgabe nicht angelegt: ${logGrund(fehler)}`);
        return ergebnis;
    }

    if (p.anhang) {
        try {
            const formular = new FormData();
            formular.append('name', p.anhang.dateiname);
            formular.append('local', new Blob([Buffer.from(p.anhang.inhalt, 'base64')]), p.anhang.dateiname);
            const antwort = await abruf(`${MEISTERTASK_API}/tasks/${aufgabeId}/attachments`, {
                method: 'POST',
                headers: kopf,
                body: formular,
                signal: AbortSignal.timeout(p.zeitlimitMs ?? ANHANG_ZEITLIMIT_MS),
            });
            if (!antwort.ok) throw new Error(`MeisterTask ${antwort.status}`);
            ergebnis.anhang = true;
        } catch (fehler) {
            log.error(`[meistertask] ${vorgang}: Anhang nicht hochgeladen: ${logGrund(fehler)}`);
        }
    }
    return ergebnis;
}
