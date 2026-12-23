'use client';

import React, { useState } from 'react';
import { ArrowRight, Building2, Phone, Sun } from 'lucide-react';
import { SITE } from '@/config/site';
import { track } from '@/lib/tracking';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { Honigfeld, useEingangsFalle } from '@/hooks/useEingangsFalle';

/**
 * Mieter freundlich aus dem Funnel führen. Das spart dem Vertrieb Zeit und
 * dem Besucher acht Fragen, die für ihn zu nichts führen.
 *
 * Bewusst ohne Newsletter-Anmeldung: Ein Verteiler ohne Double-Opt-in und
 * ohne Abmeldeweg wäre ein Rechtsproblem, kein Feature.
 */
export function AusstiegMieter({ onTrotzdem }: { onTrotzdem: () => void }) {
    return (
        <div className="rounded-[0.5rem] border-2 border-amber/40 bg-amber/5 p-5 sm:p-6">
            <div className="mb-3 flex items-center gap-2 text-navy">
                <Sun className="h-5 w-5 text-amber" aria-hidden />
                <h3 className="font-heading text-lg font-bold">Als Mieter geht auch etwas — nur anders</h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-steel">
                <p>
                    Eine Dachanlage kann nur der Eigentümer beauftragen. Zwei Wege bleiben dir
                    trotzdem:
                </p>
                <ul className="ml-5 list-disc space-y-1.5">
                    <li>
                        <strong className="text-navy">Balkonkraftwerk.</strong> Steckerfertig, ohne
                        Eingriff in die Bausubstanz, in vielen Fällen ohne Zustimmung des Vermieters
                        zulässig.
                    </li>
                    <li>
                        <strong className="text-navy">Deinen Vermieter ansprechen.</strong> Wir erstellen
                        ihm ein Angebot, wenn er es hören will — sag ihm einfach, wo er uns findet.
                    </li>
                </ul>
                <p>
                    Ruf uns an, wenn du wissen willst, was in deinem Fall geht:{' '}
                    <a href={SITE.telefonHref} className="font-semibold text-navy underline underline-offset-4">
                        {SITE.telefon}
                    </a>
                </p>
            </div>
            <button
                type="button"
                onClick={onTrotzdem}
                className="mt-4 text-sm text-steel underline underline-offset-4 hover:text-navy"
            >
                Ich bin doch Eigentümer — zurück zur Auswahl
            </button>
        </div>
    );
}

/** Gewerbe bekommt ein kurzes eigenes Formular statt des Privatkunden-Funnels. */
export function AusstiegGewerbe({ onTrotzdem }: { onTrotzdem: () => void }) {
    const store = useEnergieCheckStore();
    const [firma, setFirma] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [telefon, setTelefon] = useState('');
    const [plz, setPlz] = useState(store.plz);
    const [vorhaben, setVorhaben] = useState('');
    const [status, setStatus] = useState<'offen' | 'sendet' | 'fertig' | 'fehler'>('offen');
    const { honigRef, felder } = useEingangsFalle();

    const gueltig = firma && name && email && telefon && plz;

    async function absenden() {
        setStatus('sendet');
        try {
            const antwort = await fetch('/api/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    typ: 'gewerbe',
                    firma,
                    name,
                    email,
                    telefon,
                    plz,
                    vorhaben,
                    einstieg: store.einstieg,
                    // Unsichtbare Fallen gegen Programme, die das Formular ausfüllen.
                    ...felder(),
                }),
            });
            if (!antwort.ok) throw new Error(String(antwort.status));
            track('lead_submit', { typ: 'gewerbe' });
            setStatus('fertig');
        } catch {
            setStatus('fehler');
        }
    }

    if (status === 'fertig') {
        return (
            <div className="rounded-[0.5rem] border-2 border-navy/20 bg-pearl p-6 text-center">
                <h3 className="font-heading text-lg font-bold text-navy">Danke — angekommen.</h3>
                <p className="mt-2 text-sm text-steel">
                    {SITE.inhaber} meldet sich innerhalb von 24 Stunden bei dir. Wenn es eilt:{' '}
                    <a href={SITE.telefonHref} className="font-semibold text-navy underline underline-offset-4">
                        {SITE.telefon}
                    </a>
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-[0.5rem] border-2 border-navy/15 bg-white p-5 sm:p-6">
            <div className="mb-1 flex items-center gap-2 text-navy">
                <Building2 className="h-5 w-5 text-amber" aria-hidden />
                <h3 className="font-heading text-lg font-bold">Gewerbe: kurzer Weg statt langer Fragebogen</h3>
            </div>
            <p className="mb-4 text-sm text-steel">
                Bei Hallen, Produktion und Bürogebäuden entscheidet die Dachstatik, nicht die
                Haushaltsgröße. Fünf Angaben genügen, den Rest klären wir am Telefon.
            </p>

            <Honigfeld inputRef={honigRef} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input className={feldKlasse} placeholder="Firma" value={firma} onChange={(e) => setFirma(e.target.value)} aria-label="Firma" />
                <input className={feldKlasse} placeholder="Ansprechpartner" value={name} onChange={(e) => setName(e.target.value)} aria-label="Ansprechpartner" />
                <input className={feldKlasse} type="email" inputMode="email" placeholder="E-Mail" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="E-Mail" />
                <input className={feldKlasse} type="tel" inputMode="tel" placeholder="Telefon" value={telefon} onChange={(e) => setTelefon(e.target.value)} aria-label="Telefon" />
                <input className={feldKlasse} inputMode="numeric" maxLength={5} placeholder="PLZ des Objekts" value={plz} onChange={(e) => setPlz(e.target.value.replace(/\D/g, ''))} aria-label="PLZ des Objekts" />
                <input className={feldKlasse} placeholder="Was ist geplant? (optional)" value={vorhaben} onChange={(e) => setVorhaben(e.target.value)} aria-label="Was ist geplant" />
            </div>

            {status === 'fehler' && (
                <p className="mt-3 text-sm font-medium text-red-700">
                    Das hat nicht geklappt. Versuch es bitte erneut oder ruf uns an:{' '}
                    <a href={SITE.telefonHref} className="underline underline-offset-4">{SITE.telefon}</a>
                </p>
            )}

            <button
                type="button"
                onClick={absenden}
                disabled={!gueltig || status === 'sendet'}
                className="btn-premium mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[0.5rem] px-6 font-bold disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
                {status === 'sendet' ? 'Wird gesendet …' : 'Gewerbe-Anfrage senden'}
                <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 text-xs text-steel">
                Wir verarbeiten deine Angaben ausschließlich, um dein Anliegen zu bearbeiten
                (Art. 6 Abs. 1 lit. b DSGVO). Details in der{' '}
                <a href="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung</a>.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[rgba(15,40,80,0.08)] pt-4 text-sm">
                <a href={SITE.telefonHref} className="inline-flex items-center gap-2 font-medium text-navy">
                    <Phone className="h-4 w-4 text-amber" aria-hidden /> {SITE.telefon}
                </a>
                <button type="button" onClick={onTrotzdem} className="text-steel underline underline-offset-4 hover:text-navy">
                    Doch ein Privatgebäude — zurück zur Auswahl
                </button>
            </div>
        </div>
    );
}

const feldKlasse =
    'min-h-[48px] w-full rounded-[0.5rem] border-2 border-[rgba(15,40,80,0.12)] bg-white px-4 text-navy placeholder:text-steel/70 focus:border-navy focus:outline-none';
