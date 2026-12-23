'use client';

import React, { useState } from 'react';
import { ArrowLeft, FileUp, ShieldCheck } from 'lucide-react';
import { SITE, BESTPREIS_GARANTIE } from '@/config/site';
import { track } from '@/lib/tracking';
import { Honigfeld, useEingangsFalle } from '@/hooks/useEingangsFalle';
import { HONIGFALLE_FELD, ZEITFALLE_FELD } from '@/lib/eingangs-falle';
import { FeldFehler, FeldHaken } from '@/components/feld-status';
import { useFeldPruefung } from '@/hooks/use-feld-pruefung';
import { mailNormal, mailPruefen, pflicht, telefonPruefen } from '@/lib/feld-pruefung/eingabe';

const MAX_MB = 10;
const HAKEN = 'absolute right-4 top-1/2 -translate-y-1/2';
const FEHLER = 'mt-1 text-sm font-medium text-red-700';

/**
 * Kurzer Pfad für die Kaufentschlossenen, die schon Angebote sammeln. Statt
 * gegen den Reflex zu arbeiten, nutzen wir ihn — und bekommen nebenbei
 * Wettbewerbspreise als Marktdaten.
 */
export function BestpreisPfad({ onZurueck }: { onZurueck: () => void }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [telefon, setTelefon] = useState('');
    const [datei, setDatei] = useState<File | null>(null);
    const [status, setStatus] = useState<'offen' | 'sendet' | 'fertig' | 'fehler'>('offen');
    const [meldung, setMeldung] = useState('');
    const { honigRef, felder } = useEingangsFalle();

    // Prüfen beim Tippen; der Knopf nutzt dieselben Prüfungen.
    const p = {
        name: useFeldPruefung((w) => pflicht(w, 'Bitte deinen Namen angeben.')),
        email: useFeldPruefung((w) => mailPruefen(w, { pflichtfeld: true })),
        telefon: useFeldPruefung((w) => telefonPruefen(w, { pflichtfeld: true })),
    };
    const offen = [
        !name.trim() && 'Name',
        !mailPruefen(email, { pflichtfeld: true }).ok && 'E-Mail-Adresse',
        !telefonPruefen(telefon, { pflichtfeld: true }).ok && 'Telefonnummer',
    ].filter(Boolean) as string[];
    const gueltig = offen.length === 0;

    async function absenden() {
        if (datei && datei.size > MAX_MB * 1024 * 1024) {
            setMeldung(`Die Datei ist größer als ${MAX_MB} MB. Schick sie uns bitte per Mail an ${SITE.email}.`);
            setStatus('fehler');
            return;
        }

        setStatus('sendet');
        setMeldung('');
        try {
            const formular = new FormData();
            formular.append('name', name);
            formular.append('email', mailNormal(email));
            formular.append('telefon', telefon.trim());
            if (datei) formular.append('angebot', datei);
            // Unsichtbare Fallen gegen Programme, die das Formular ausfüllen.
            const fallen = felder();
            formular.append(HONIGFALLE_FELD, String(fallen[HONIGFALLE_FELD]));
            formular.append(ZEITFALLE_FELD, String(fallen[ZEITFALLE_FELD]));

            const antwort = await fetch('/api/bestpreis', { method: 'POST', body: formular });
            if (!antwort.ok) throw new Error(String(antwort.status));

            track('bestpreis_upload', { mit_datei: !!datei });
            setStatus('fertig');
        } catch {
            setMeldung(`Das hat nicht geklappt. Versuch es bitte erneut, ruf uns an (${SITE.telefon}) oder schick dein Angebot per Mail an ${SITE.email}.`);
            setStatus('fehler');
        }
    }

    if (status === 'fertig') {
        return (
            <div className="rounded-[0.5rem] border-2 border-navy/15 bg-pearl p-6">
                <h2 className="font-heading text-xl font-bold text-navy">Angekommen — wir vergleichen ehrlich.</h2>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                    {SITE.inhaber} sieht sich dein Angebot an und meldet sich innerhalb von 24 Stunden.
                    Wenn es vergleichbar und günstiger ist, sagen wir das genauso deutlich, wie wenn es
                    das nicht ist — dann erklären wir dir, woran es liegt.
                </p>
                <a href={SITE.telefonHref} className="mt-4 inline-block font-semibold text-navy underline underline-offset-4">
                    {SITE.telefon}
                </a>
            </div>
        );
    }

    return (
        <div>
            <button
                type="button"
                onClick={onZurueck}
                className="mb-4 inline-flex items-center gap-2 text-sm text-steel underline-offset-4 hover:text-navy hover:underline"
            >
                <ArrowLeft className="h-4 w-4" /> Zurück zum Energie-Check
            </button>

            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                Schick uns dein bestes Angebot.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-steel">
                {BESTPREIS_GARANTIE.freigegeben
                    ? 'Ist es vergleichbar und günstiger, unterbieten wir es.'
                    : 'Wir vergleichen es ehrlich mit unserem.'}{' '}
                Ist es nicht vergleichbar, sagen wir dir ehrlich, woran das liegt — welche Modulklasse, welche Garantie, welche
                Montageart dahintersteckt.
            </p>

            <div className="mt-5 space-y-3">
                <Honigfeld inputRef={honigRef} />
                <div>
                    <div className="relative">
                        <input {...p.name.feld} aria-describedby="bestpreis-name-fehler" className={`${feld} pr-11`} placeholder="Dein Name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Dein Name" autoComplete="name" />
                        <FeldHaken sichtbar={p.name.zustand === 'ok'} className={HAKEN} />
                    </div>
                    <FeldFehler id="bestpreis-name-fehler" pruefung={p.name} className={FEHLER} />
                </div>
                <div>
                    <div className="relative">
                        <input {...p.email.feld} aria-describedby="bestpreis-email-fehler" className={`${feld} pr-11`} type="email" inputMode="email" autoComplete="email" spellCheck={false} placeholder="E-Mail-Adresse" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="E-Mail-Adresse" />
                        <FeldHaken sichtbar={p.email.zustand === 'ok'} className={HAKEN} />
                    </div>
                    <FeldFehler id="bestpreis-email-fehler" pruefung={p.email} className={FEHLER} />
                </div>
                <div>
                    <div className="relative">
                        <input {...p.telefon.feld} aria-describedby="bestpreis-telefon-fehler" className={`${feld} pr-11`} type="tel" inputMode="tel" autoComplete="tel" placeholder="Telefonnummer" value={telefon} onChange={(e) => setTelefon(e.target.value)} aria-label="Telefonnummer" />
                        <FeldHaken sichtbar={p.telefon.zustand === 'ok'} className={HAKEN} />
                    </div>
                    <FeldFehler id="bestpreis-telefon-fehler" pruefung={p.telefon} className={FEHLER} />
                </div>

                <label className="flex min-h-[56px] cursor-pointer items-center gap-3 rounded-[0.5rem] border-2 border-dashed border-[rgba(15,40,80,0.2)] bg-white px-4 py-3 hover:border-amber">
                    <FileUp className="h-5 w-5 flex-shrink-0 text-amber" aria-hidden />
                    <span className="text-sm text-steel">
                        {datei ? (
                            <strong className="text-navy">{datei.name}</strong>
                        ) : (
                            <>Angebot als PDF oder Foto anhängen <span className="text-steel/70">(optional, max. {MAX_MB} MB)</span></>
                        )}
                    </span>
                    <input
                        type="file"
                        accept="application/pdf,image/*"
                        className="sr-only"
                        onChange={(e) => setDatei(e.target.files?.[0] ?? null)}
                    />
                </label>
            </div>

            {status === 'fehler' && meldung && (
                <p className="mt-3 rounded-[0.5rem] border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800">{meldung}</p>
            )}

            <button
                type="button"
                onClick={absenden}
                disabled={!gueltig || status === 'sendet'}
                className={[
                    'mt-5 inline-flex min-h-[56px] w-full items-center justify-center rounded-[0.5rem] px-8 text-base font-bold transition-all sm:w-auto',
                    !gueltig || status === 'sendet'
                        ? 'cursor-not-allowed bg-[rgba(15,40,80,0.08)] text-steel'
                        : 'btn-premium hover:scale-[1.01]',
                ].join(' ')}
            >
                {status === 'sendet' ? 'Wird gesendet …' : 'Angebot vergleichen lassen'}
            </button>
            {!gueltig && (
                <p className="mt-2 text-sm text-steel" aria-live="polite">
                    Noch offen: {offen.join(', ')}
                </p>
            )}

            {BESTPREIS_GARANTIE.freigegeben && (
                <details className="mt-5 rounded-[0.5rem] border border-[rgba(15,40,80,0.12)] bg-white p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-navy">
                        Was heißt „vergleichbar"?
                    </summary>
                    <ul className="mt-2 ml-5 list-disc space-y-1 text-sm text-steel">
                        {BESTPREIS_GARANTIE.bedingungen.map((b) => (
                            <li key={b}>{b}</li>
                        ))}
                    </ul>
                </details>
            )}

            <p className="mt-4 flex gap-2 text-xs leading-relaxed text-steel">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                <span>
                    Dein Angebot und deine Kontaktdaten nutzen wir ausschließlich für diesen Vergleich
                    (Art. 6 Abs. 1 lit. b DSGVO) und geben sie nicht weiter. Mehr in der{' '}
                    <a href="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung</a>.
                </span>
            </p>
        </div>
    );
}

const feld =
    'min-h-[52px] w-full rounded-[0.5rem] border-2 border-[rgba(15,40,80,0.12)] bg-white px-4 text-navy placeholder:text-steel/70 focus:border-navy focus:outline-none';
