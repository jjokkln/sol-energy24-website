'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ShieldCheck } from 'lucide-react';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { LABEL, SCHRITTE_GESAMT, SCHRITT_TITEL } from '@/lib/energie-check/constants';
import { aufHundert, berechneErgebnis } from '@/lib/energie-check/berechnung';
import { SITE } from '@/config/site';
import { FREIGABEN } from '@/config/site';
import { Schritt } from '../ui';
import { track } from '@/lib/tracking';
import { Honigfeld, useEingangsFalle } from '@/hooks/useEingangsFalle';
import type { GewerkId } from '@/lib/energie-check/types';
import { FeldFehler, FeldHaken } from '@/components/feld-status';
import { useFeldPruefung, type FeldPruefung } from '@/hooks/use-feld-pruefung';
import { mailNormal, mailPruefen, pflicht, telefonPruefen } from '@/lib/feld-pruefung/eingabe';

const ZUSAGEN = [
    'Kein Vertriebsbesuch, kein Termin am Küchentisch',
    `Kein Callcenter — du sprichst mit ${SITE.inhaber} persönlich`,
    'Unverbindlich, du entscheidest in Ruhe',
    'Antwort innerhalb von 24 Stunden',
];

export function Schritt8Kontakt() {
    const store = useEnergieCheckStore();
    const router = useRouter();
    const [status, setStatus] = useState<'offen' | 'sendet' | 'fehler'>('offen');
    const { honigRef, felder } = useEingangsFalle();

    // Prüfen beim Tippen. Der Knopf nutzt dieselben Prüfungen und nennt,
    // was noch fehlt, statt grau zu bleiben, ohne zu sagen warum.
    const p = {
        vorname: useFeldPruefung((w) => pflicht(w, 'Bitte deinen Vornamen angeben.')),
        nachname: useFeldPruefung((w) => pflicht(w, 'Bitte deinen Nachnamen angeben.')),
        email: useFeldPruefung((w) => mailPruefen(w, { pflichtfeld: true })),
        telefon: useFeldPruefung((w) => telefonPruefen(w, { pflichtfeld: true })),
    };
    const offen = [
        !store.vorname.trim() && 'Vorname',
        !store.nachname.trim() && 'Nachname',
        !mailPruefen(store.email, { pflichtfeld: true }).ok && 'E-Mail-Adresse',
        !telefonPruefen(store.telefon, { pflichtfeld: true }).ok && 'Telefonnummer',
    ].filter(Boolean) as string[];
    const gueltig = offen.length === 0;

    async function absenden() {
        setStatus('sendet');
        const ergebnis = berechneErgebnis(store, FREIGABEN.finanzierung);
        const gewerke = (Object.keys(store.gewerke) as GewerkId[]).filter((g) => store.gewerke[g]);

        const nutzlast = {
            typ: 'energie-check',
            einstieg: store.einstieg,
            vorname: store.vorname,
            nachname: store.nachname,
            email: mailNormal(store.email),
            telefon: store.telefon.trim(),
            plz: store.plz,
            // Lesbare Werte, damit der Lead ohne Nachschlagen verständlich ist.
            stromkosten: store.stromkosten ? LABEL.stromkosten[store.stromkosten] : '',
            gebaeudetyp: store.gebaeudetyp ? LABEL.gebaeudetyp[store.gebaeudetyp] : '',
            wohnstatus: store.wohnstatus ? LABEL.wohnstatus[store.wohnstatus] : '',
            heizung: store.heizung ? LABEL.heizung[store.heizung] : '',
            pvBestand: store.pvBestand ? LABEL.pvBestand[store.pvBestand] : '',
            eauto: store.eauto ? LABEL.eauto[store.eauto] : '',
            klimaBestand: store.klimaBestand ? LABEL.klimaBestand[store.klimaBestand] : '',
            ziele: store.ziele.map((z) => LABEL.ziele[z]),
            gewerke: gewerke.map((g) => LABEL.gewerke[g]),
            angenommeneVorschlaege: store.angenommeneVorschlaege,
            empfehlung: {
                kwp: ergebnis.kwp,
                speicherKwh: ergebnis.speicherKwh,
                jahresverbrauch: Math.round(ergebnis.jahresverbrauch),
                preisVon: aufHundert(ergebnis.preisVon),
                preisBis: aufHundert(ergebnis.preisBis),
                ersparnisJahr: aufHundert(ergebnis.ersparnisJahr),
            },
            // Unsichtbare Fallen gegen Programme, die das Formular ausfüllen.
            ...felder(),
        };

        try {
            const antwort = await fetch('/api/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(nutzlast),
            });
            if (!antwort.ok) throw new Error(String(antwort.status));

            track('lead_submit', {
                gewerke,
                anzahl_gewerke: gewerke.length,
                auftragswert_geschaetzt: aufHundert(ergebnis.preisVon),
                einstieg: store.einstieg,
                crosssell_angenommen: store.angenommeneVorschlaege.length,
            });

            router.push('/konfigurator/danke');
        } catch {
            setStatus('fehler');
        }
    }

    return (
        <Schritt
            nummer={8}
            gesamt={SCHRITTE_GESAMT}
            titel={SCHRITT_TITEL[7]}
            frage="Wohin dürfen wir dein Festpreis-Angebot schicken?"
            unterzeile="Vier Angaben — deine Adresse haben wir aus Schritt 3, den Rest klären wir bei Bedarf."
        >
            <Honigfeld inputRef={honigRef} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Feld label="Vorname" pruefung={p.vorname} value={store.vorname} autoComplete="given-name" onChange={(v) => store.setzeWert('vorname', v)} />
                <Feld label="Nachname" pruefung={p.nachname} value={store.nachname} autoComplete="family-name" onChange={(v) => store.setzeWert('nachname', v)} />
                <Feld
                    label="E-Mail-Adresse"
                    pruefung={p.email}
                    value={store.email}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    className="sm:col-span-2"
                    onChange={(v) => store.setzeWert('email', v)}
                />
                <Feld
                    label="Telefonnummer"
                    pruefung={p.telefon}
                    value={store.telefon}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="sm:col-span-2"
                    hinweis="Für kurze Rückfragen zum Dach — wir rufen einmal an, nicht dreimal."
                    onChange={(v) => store.setzeWert('telefon', v)}
                />
            </div>

            <ul className="mt-5 space-y-2">
                {ZUSAGEN.map((z) => (
                    <li key={z} className="flex items-start gap-2 text-sm text-navy">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" aria-hidden />
                        {z}
                    </li>
                ))}
            </ul>

            {status === 'fehler' && (
                <p className="mt-4 rounded-[0.5rem] border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800">
                    Das Absenden hat nicht geklappt. Versuch es bitte noch einmal — oder ruf uns an:{' '}
                    <a href={SITE.telefonHref} className="underline underline-offset-4">{SITE.telefon}</a>
                </p>
            )}

            <button
                type="button"
                onClick={absenden}
                disabled={!gueltig || status === 'sendet'}
                className={[
                    'mt-5 inline-flex min-h-[56px] w-full items-center justify-center rounded-[0.5rem] px-8 text-base font-bold transition-all',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2',
                    !gueltig || status === 'sendet'
                        ? 'cursor-not-allowed bg-[rgba(15,40,80,0.08)] text-steel'
                        : 'btn-premium hover:scale-[1.01]',
                ].join(' ')}
            >
                {status === 'sendet' ? 'Wird gesendet …' : 'Meine Energielösung + Festpreis erhalten →'}
            </button>
            {!gueltig && (
                <p className="mt-2 text-sm text-steel" aria-live="polite">
                    Noch offen: {offen.join(', ')}
                </p>
            )}

            <p className="mt-4 flex gap-2 text-xs leading-relaxed text-steel">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                <span>
                    Wir verarbeiten deine Angaben ausschließlich, um dein Angebot zu erstellen und dich
                    dazu zu kontaktieren (Art. 6 Abs. 1 lit. b DSGVO). Keine Weitergabe an Dritte zu
                    Werbezwecken, kein Newsletter. Details und deine Rechte:{' '}
                    <a href="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung</a>.
                </span>
            </p>
        </Schritt>
    );
}

function Feld({
    label,
    value,
    onChange,
    type = 'text',
    inputMode,
    autoComplete,
    className,
    hinweis,
    pruefung,
}: {
    pruefung: FeldPruefung;
    label: string;
    value: string;
    onChange: (v: string) => void;
    type?: string;
    inputMode?: 'text' | 'email' | 'tel' | 'numeric';
    autoComplete?: string;
    className?: string;
    hinweis?: string;
}) {
    const id = `feld-${label.toLowerCase().replace(/[^a-z]/g, '')}`;
    return (
        <div className={className}>
            <label htmlFor={id} className="mb-1 block text-sm font-semibold text-navy">
                {label}
            </label>
            <div className="relative">
            <input
                {...pruefung.feld}
                aria-describedby={`${id}-fehler${hinweis ? ` ${id}-hinweis` : ''}`}
                id={id}
                type={type}
                spellCheck={type === 'email' ? false : undefined}
                inputMode={inputMode}
                autoComplete={autoComplete}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="min-h-[52px] w-full rounded-[0.5rem] border-2 border-[rgba(15,40,80,0.12)] bg-white px-4 pr-11 text-navy focus:border-navy focus:outline-none aria-[invalid=true]:border-red-600"
            />
            <FeldHaken sichtbar={pruefung.zustand === 'ok'} className="absolute right-4 top-1/2 -translate-y-1/2" />
            </div>
            <FeldFehler id={`${id}-fehler`} pruefung={pruefung} className="mt-1 text-sm font-medium text-red-700" />
            {hinweis && <p id={`${id}-hinweis`} className="mt-1 text-xs text-steel">{hinweis}</p>}
        </div>
    );
}
