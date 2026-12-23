/**
 * Inhalt der Anfrage-Mails: reine Funktionen ohne Netz, ohne Umgebung, ohne
 * Datenbank. Dadurch lassen sie sich mit einem Fake-Versender testen
 * (`tests/mail.test.ts`) und laufen weder im Browser noch brauchen sie
 * `server-only`.
 *
 * Zwei Mails, zwei Vertrauensstufen:
 *
 *  - Benachrichtigung an Sol-Energy24: zeigt alles, was der Besucher
 *    angegeben hat, damit der Betrieb ohne Datenbank antworten kann. Der Text kommt
 *    vom Besucher und wird deshalb überall HTML-maskiert und in Kopfzeilen von
 *    Zeilenumbrüchen befreit (Header-Injection).
 *
 *  - Bestätigung an den Absender: geht an eine Adresse, die jeder in das
 *    Formular schreiben kann, also auch an Fremde. Sie enthält deshalb **nichts
 *    Freitextliches** aus dem Formular: Antworten stehen nur drin, wenn sie
 *    einer der festen Auswahlen des Energie-Checks entsprechen (`LABEL`), die
 *    Postleitzahl nur als fünf Ziffern, der Vorname nur als einfacher Name.
 *    Sonst ließe sich über das Formular beliebiger Text im Namen von
 *    Sol-Energy24 an beliebige Adressen verschicken. Keine Preise, keine
 *    Fristen, keine Zusagen.
 */
import { LABEL } from '../energie-check/constants';

export type LeadDaten = Record<string, unknown>;

export type MailNachricht = {
    to: string[];
    subject: string;
    text: string;
    html: string;
    replyTo?: string;
    /** Dateien als Anhang (Base64), bisher nur das Angebot beim Bestpreis. */
    anhaenge?: { dateiname: string; inhalt: string }[];
};

/**
 * Der Transport als Funktion, damit Tests ihn austauschen können. Gibt die
 * Kennung des Anbieters zurück (oder null) und wirft bei jedem Fehler.
 */
export type Versender = (nachricht: MailNachricht, idempotenz: string) => Promise<string | null>;

export type Absender = {
    firma: string;
    inhaber: string;
    strasse: string;
    plz: string;
    ort: string;
    telefon: string;
    email: string;
    /** Adresse der Seite ohne Schrägstrich am Ende, z. B. https://sol-energy24.de */
    url: string;
};

// ---------------------------------------------------------------- Bausteine

const MAX_WERT = 1000;

/** Entfernt Steuerzeichen (auch Zeilenumbrüche, U+2028/2029) und kürzt: für Betreff und andere Kopfzeilen. */
export function kopfzeile(wert: string, max = 120): string {
    return wert
        .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, max);
}

export function maskiere(wert: unknown): string {
    return String(wert ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Eine einzelne, einfache Adresse. Streng mit Absicht: kein Anzeigename, keine
 * Kommas, keine Klammern, keine Leerzeichen. Was hier durchgeht, kann nicht
 * zwei Empfänger oder eine zweite Kopfzeile einschleusen.
 */
export function gueltigeEmail(wert: unknown): string | null {
    if (typeof wert !== 'string') return null;
    const email = wert.trim();
    if (email.length < 6 || email.length > 254) return null;
    if (!/^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]{2,}$/.test(email)) return null;
    if (email.includes('..') || email.startsWith('.') || email.includes('.@')) return null;
    return email;
}

/** Klartext eines Wertes: Zeichenketten gekürzt, Listen mit Komma, Zahlen und Wahrheitswerte lesbar. */
function alsWert(wert: unknown): string {
    if (wert === null || wert === undefined) return '';
    if (typeof wert === 'string') return bereinigeText(wert).slice(0, MAX_WERT);
    if (typeof wert === 'number') return Number.isFinite(wert) ? String(wert) : '';
    if (typeof wert === 'boolean') return wert ? 'ja' : 'nein';
    if (Array.isArray(wert)) {
        return wert.map(alsWert).filter(Boolean).join(', ').slice(0, MAX_WERT);
    }
    try {
        return bereinigeText(JSON.stringify(wert) ?? '').slice(0, 300);
    } catch {
        return '';
    }
}

/** Behält Zeilenumbrüche (Freitext), entfernt alle anderen Steuerzeichen. */
function bereinigeText(text: string): string {
    return text
        .replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u2028\u2029]/g, ' ')
        .replace(/\r\n?/g, '\n')
        .trim();
}

function euro(wert: unknown): string {
    return typeof wert === 'number' && Number.isFinite(wert)
        ? `${Math.round(wert).toLocaleString('de-DE')} €`
        : '';
}

function zahl(wert: unknown, einheit: string): string {
    return typeof wert === 'number' && Number.isFinite(wert)
        ? `${wert.toLocaleString('de-DE', { maximumFractionDigits: 1 })} ${einheit}`
        : '';
}

function datumUhrzeit(d: Date): string {
    return d.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', dateStyle: 'medium', timeStyle: 'short' });
}

const ART: Record<string, string> = {
    'energie-check': 'Energie-Check',
    gewerbe: 'Gewerbe-Anfrage',
    bestpreis: 'Bestpreis-Angebot',
};

export function artVon(lead: LeadDaten): string {
    const typ = typeof lead.typ === 'string' ? lead.typ : '';
    return ART[typ] ?? (typ ? kopfzeile(typ, 40) : 'Anfrage');
}

/** Name zur Anzeige und für den Betreff. */
export function namenVon(lead: LeadDaten): string {
    const vorname = typeof lead.vorname === 'string' ? lead.vorname : '';
    const nachname = typeof lead.nachname === 'string' ? lead.nachname : '';
    const kombi = `${vorname} ${nachname}`.trim();
    const name = kombi || (typeof lead.name === 'string' ? lead.name : '');
    return kopfzeile(name, 80) || 'ohne Namen';
}

// ------------------------------------------------------- Benachrichtigung

export type BenachrichtigungKontext = {
    /** Kennung des Vorgangs (zufällig je Anfrage). */
    id: string;
    eingang: Date;
    /** Dateiname des Angebots, das dieser Mail angehängt ist (Bestpreis). */
    angehaengt?: string | null;
};

export type Zeile = [string, string];

const BEKANNT: Record<string, string> = {
    typ: '',
    einstieg: 'Einstieg',
    vorname: '',
    nachname: '',
    name: '',
    firma: 'Firma',
    email: 'E-Mail',
    telefon: 'Telefon',
    plz: 'Postleitzahl',
    stromkosten: 'Stromkosten',
    gebaeudetyp: 'Gebäude',
    wohnstatus: 'Wohnstatus',
    heizung: 'Heizung',
    pvBestand: 'Vorhandene Photovoltaik',
    eauto: 'E-Auto',
    klimaBestand: 'Vorhandene Klimaanlage',
    ziele: 'Ziele',
    gewerke: 'Gewünschte Gewerke',
    angenommeneVorschlaege: 'Angenommene Vorschläge',
    empfehlung: '',
    vorhaben: 'Vorhaben',
    angebot_datei: '',
    upload_hinweis: 'Hinweis zum Upload',
};

const MAX_WEITERE = 20;

/** Die Zeilen der Benachrichtigung (Feld, Wert). Auch die MeisterTask-Aufgabe nutzt sie. */
export function zeilenVon(lead: LeadDaten, ctx: BenachrichtigungKontext): Zeile[] {
    const zeilen: Zeile[] = [['Art der Anfrage', artVon(lead)]];
    const nimm = (bezeichnung: string, wert: string) => {
        if (wert) zeilen.push([bezeichnung, wert]);
    };

    const kombi = namenVon(lead);
    nimm('Name', kombi === 'ohne Namen' ? '' : kombi);
    for (const schluessel of ['firma', 'email', 'telefon', 'plz'] as const) {
        nimm(BEKANNT[schluessel], alsWert(lead[schluessel]));
    }
    for (const schluessel of [
        'einstieg', 'stromkosten', 'gebaeudetyp', 'wohnstatus', 'heizung', 'pvBestand', 'eauto',
        'klimaBestand', 'ziele', 'gewerke', 'angenommeneVorschlaege', 'vorhaben', 'upload_hinweis',
    ] as const) {
        nimm(BEKANNT[schluessel], alsWert(lead[schluessel]));
    }

    const e = lead.empfehlung;
    if (e && typeof e === 'object' && !Array.isArray(e)) {
        const r = e as Record<string, unknown>;
        const teile = [
            zahl(r.kwp, 'kWp'),
            r.speicherKwh ? `Speicher ${zahl(r.speicherKwh, 'kWh')}` : '',
            r.jahresverbrauch ? `Jahresverbrauch ${zahl(r.jahresverbrauch, 'kWh')}` : '',
            r.preisVon && r.preisBis ? `Richtwert ${euro(r.preisVon)} bis ${euro(r.preisBis)}` : '',
            r.ersparnisJahr ? `Ersparnis ${euro(r.ersparnisJahr)} im Jahr` : '',
        ].filter(Boolean);
        nimm('Ersteinschätzung des Energie-Checks (unverbindlich)', teile.join(' · '));
    }

    if (typeof lead.angebot_datei === 'string' && lead.angebot_datei) {
        nimm(
            'Hochgeladenes Angebot',
            ctx.angehaengt
                ? `${ctx.angehaengt} (als Anhang dieser Mail)`
                : 'Datei konnte nicht angehängt werden, bitte beim Anfragenden nachfragen',
        );
    }

    // Alles, was der Besucher sonst noch mitgeschickt hat (die Route nimmt
    // beliebige Felder an): begrenzt, damit niemand die Mail aufbläht.
    let weitere = 0;
    for (const [schluessel, wert] of Object.entries(lead)) {
        if (schluessel in BEKANNT) continue;
        const text = alsWert(wert);
        if (!text || weitere >= MAX_WEITERE) continue;
        weitere += 1;
        zeilen.push([`Weitere Angabe „${kopfzeile(schluessel, 40)}“`, text]);
    }

    zeilen.push(['Eingang', datumUhrzeit(ctx.eingang)]);
    zeilen.push(['Vorgang', kurzeId(ctx.id)]);
    return zeilen;
}

export function kurzeId(id: string): string {
    return id.replace(/[^0-9a-zA-Z]/g, '').slice(0, 8).toUpperCase() || 'ohne Nummer';
}

export function benachrichtigung(
    lead: LeadDaten,
    ctx: BenachrichtigungKontext,
): Omit<MailNachricht, 'to'> {
    const zeilen = zeilenVon(lead, ctx);
    const art = artVon(lead);
    const email = gueltigeEmail(lead.email);

    const text =
        `Neue Anfrage über die Website (${art})\n\n` +
        zeilen.map(([feld, wert]) => `${feld}: ${wert}`).join('\n');

    const zelleKopf =
        'padding:6px 14px 6px 0;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:20px;color:#5B6370;white-space:nowrap;';
    const zelleWert =
        'padding:6px 0;vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:20px;color:#14161A;';
    const html =
        '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8">' +
        '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">' +
        '</head><body style="margin:0;padding:0;background:#FFFFFF;">' +
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF;"><tr><td align="center" style="padding:24px 16px;">' +
        '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">' +
        `<tr><td style="font-family:Arial,Helvetica,sans-serif;font-size:20px;line-height:26px;font-weight:bold;color:#0F2850;padding-bottom:12px;">Neue Anfrage über die Website</td></tr>` +
        `<tr><td style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:20px;color:#5B6370;padding-bottom:12px;">${maskiere(art)}</td></tr>` +
        '<tr><td><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">' +
        zeilen
            .map(([feld, wert]) => {
                const inhalt = maskiere(wert).replace(/\n/g, '<br>');
                return `<tr><td style="${zelleKopf}">${maskiere(feld)}</td><td style="${zelleWert}">${inhalt}</td></tr>`;
            })
            .join('') +
        '</table></td></tr>' +
        `<tr><td style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#5B6370;padding-top:16px;">${
            email ? 'Mit „Antworten“ geht die Mail direkt an den Anfragenden.' : 'Keine gültige E-Mail-Adresse angegeben, bitte anrufen.'
        }</td></tr>` +
        '</table></td></tr></table></body></html>';

    return {
        subject: kopfzeile(`Neue Anfrage (${art}): ${namenVon(lead)}`),
        text,
        html,
        replyTo: email ?? undefined,
    };
}

// -------------------------------------------------------------- Bestätigung

export type BestaetigungKontext = {
    id: string;
    absender: Absender;
    /** Bestpreis: Ist die Datei angekommen? Sonst bleibt der Satz weg. */
    dateiGespeichert?: boolean;
    /** Antworten auf die Bestätigung gehen an diese Adresse. */
    antwortAn: string;
};

function auswahl(wert: unknown, erlaubt: readonly string[]): string {
    return typeof wert === 'string' && erlaubt.includes(wert) ? wert : '';
}

function auswahlListe(wert: unknown, erlaubt: readonly string[]): string {
    if (!Array.isArray(wert)) return '';
    return wert
        .filter((w): w is string => typeof w === 'string' && erlaubt.includes(w))
        .filter((w, i, alle) => alle.indexOf(w) === i)
        .join(', ');
}

/** Ein einfacher Vorname: Buchstaben, höchstens zwei Wörter. Alles andere ergibt „Hallo,“. */
export function anredeName(lead: LeadDaten): string {
    const roh = typeof lead.vorname === 'string' ? lead.vorname.trim() : '';
    const wort = String.raw`\p{L}[\p{L}'’-]{0,29}`;
    return new RegExp(`^${wort}( ${wort})?$`, 'u').test(roh) ? roh : '';
}

/** Die Angaben, die zurückgespiegelt werden dürfen, und nur diese. */
export function zusammenfassung(lead: LeadDaten, ctx: Pick<BestaetigungKontext, 'dateiGespeichert'>): Zeile[] {
    const art = typeof lead.typ === 'string' ? lead.typ : '';
    const zeilen: Zeile[] = [];
    const nimm = (bezeichnung: string, wert: string) => {
        if (wert) zeilen.push([bezeichnung, wert]);
    };

    if (art === 'bestpreis') {
        nimm('Anfrage', 'Angebotsvergleich (Bestpreis)');
        if (ctx.dateiGespeichert) nimm('Angebot', 'Datei ist bei uns angekommen');
        return zeilen;
    }

    nimm('Anfrage', art === 'gewerbe' ? 'Gewerbe-Anfrage' : 'Energie-Check');
    nimm('Postleitzahl', typeof lead.plz === 'string' && /^\d{5}$/.test(lead.plz.trim()) ? lead.plz.trim() : '');
    nimm('Gewünschte Gewerke', auswahlListe(lead.gewerke, Object.values(LABEL.gewerke)));
    nimm('Gebäude', auswahl(lead.gebaeudetyp, Object.values(LABEL.gebaeudetyp)));
    nimm('Wohnstatus', auswahl(lead.wohnstatus, Object.values(LABEL.wohnstatus)));
    nimm('Stromkosten', auswahl(lead.stromkosten, Object.values(LABEL.stromkosten)));
    nimm('Heizung', auswahl(lead.heizung, Object.values(LABEL.heizung)));
    nimm('Vorhandene Photovoltaik', auswahl(lead.pvBestand, Object.values(LABEL.pvBestand)));
    nimm('E-Auto', auswahl(lead.eauto, Object.values(LABEL.eauto)));
    nimm('Vorhandene Klimaanlage', auswahl(lead.klimaBestand, Object.values(LABEL.klimaBestand)));
    nimm('Ziele', auswahlListe(lead.ziele, Object.values(LABEL.ziele)));
    return zeilen;
}

export function bestaetigung(lead: LeadDaten, ctx: BestaetigungKontext): Omit<MailNachricht, 'to'> {
    const { absender: a } = ctx;
    const vorname = anredeName(lead);
    const anrede = vorname ? `Hallo ${vorname},` : 'Hallo,';
    const zeilen = zusammenfassung(lead, ctx);
    const vorgang = kurzeId(ctx.id);
    const adresse = `${a.strasse}, ${a.plz} ${a.ort}`;

    const saetze = [
        'wir haben deine Anfrage erhalten.',
        'Wenn du etwas ergänzen oder ändern möchtest, antworte einfach auf diese Mail oder ruf uns an.',
    ];
    const hinweis =
        'Du bekommst diese Mail, weil jemand deine E-Mail-Adresse in unserem Formular angegeben hat. ' +
        'Warst du das nicht, kannst du sie ignorieren; schreib uns, wenn wir deine Angaben löschen sollen.';
    const datenschutz = `Wie wir mit deinen Daten umgehen: ${a.url}/datenschutz`;
    const kontakt = [`Telefon ${a.telefon}`, a.email];

    const text = [
        anrede,
        '',
        saetze.join('\n'),
        ...(zeilen.length ? ['', 'Deine Angaben:', ...zeilen.map(([f, w]) => `- ${f}: ${w}`)] : []),
        '',
        `Vorgang ${vorgang}`,
        '',
        hinweis,
        datenschutz,
        '',
        'Viele Grüße',
        `${a.firma}, Inhaber ${a.inhaber}`,
        adresse,
        kontakt.join(' · '),
        `Impressum: ${a.url}/impressum`,
    ].join('\n');

    const basis = 'font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:23px;color:#14161A;';
    const klein = 'font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#5B6370;';
    const link = 'color:#0F2850;';
    const html =
        '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8">' +
        '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">' +
        '</head><body style="margin:0;padding:0;background:#F4F6F9;">' +
        `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Deine Anfrage bei ${maskiere(a.firma)} ist eingegangen.</div>` +
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F4F6F9" style="background:#F4F6F9;"><tr><td align="center" style="padding:24px 12px;">' +
        '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;">' +
        `<tr><td bgcolor="#0F2850" style="background:#0F2850;padding:18px 28px;font-family:Arial,Helvetica,sans-serif;font-size:18px;line-height:24px;font-weight:bold;color:#FFFFFF;"><font color="#FFFFFF">${maskiere(a.firma)}</font></td></tr>` +
        '<tr><td style="padding:28px 28px 8px 28px;">' +
        `<p style="margin:0 0 14px 0;${basis}">${maskiere(anrede)}</p>` +
        saetze.map((s) => `<p style="margin:0 0 14px 0;${basis}">${maskiere(s)}</p>`).join('') +
        '</td></tr>' +
        (zeilen.length
            ? '<tr><td style="padding:0 28px 8px 28px;">' +
              `<p style="margin:0 0 6px 0;${basis}font-weight:bold;">Deine Angaben</p>` +
              '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">' +
              zeilen
                  .map(
                      ([f, w]) =>
                          `<tr><td style="padding:3px 14px 3px 0;vertical-align:top;${klein}font-size:14px;white-space:nowrap;">${maskiere(f)}</td>` +
                          `<td style="padding:3px 0;vertical-align:top;${basis}font-size:14px;line-height:20px;">${maskiere(w)}</td></tr>`,
                  )
                  .join('') +
              '</table></td></tr>'
            : '') +
        `<tr><td style="padding:12px 28px 4px 28px;${klein}">Vorgang ${maskiere(vorgang)}</td></tr>` +
        `<tr><td style="padding:12px 28px 4px 28px;${klein}">${maskiere(hinweis)}<br><a href="${maskiere(a.url)}/datenschutz" style="${link}">Datenschutzerklärung</a></td></tr>` +
        `<tr><td style="padding:16px 28px 28px 28px;${basis}font-size:14px;line-height:21px;">Viele Grüße<br><strong>${maskiere(a.firma)}</strong>, Inhaber ${maskiere(a.inhaber)}<br>` +
        `${maskiere(adresse)}<br>Telefon ${maskiere(a.telefon)} · <a href="mailto:${maskiere(a.email)}" style="${link}">${maskiere(a.email)}</a><br>` +
        `<a href="${maskiere(a.url)}/impressum" style="${link}">Impressum</a></td></tr>` +
        '</table></td></tr></table></body></html>';

    return {
        subject: `Deine Anfrage bei ${kopfzeile(a.firma, 60)} ist eingegangen`,
        text,
        html,
        replyTo: ctx.antwortAn,
    };
}
