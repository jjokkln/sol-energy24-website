'use client';

import React from 'react';
import { MapPin } from 'lucide-react';
import Image from 'next/image';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { SCHRITTE_GESAMT, SCHRITT_TITEL } from '@/lib/energie-check/constants';
import { gebiet, inNrw } from '@/lib/energie-check/plz';
import { MicroFeedback, Schritt, Weiter } from '../ui';
import { SITE } from '@/config/site';
import { track } from '@/lib/tracking';

export function Schritt3Ort() {
    const store = useEnergieCheckStore();
    const plz = store.plz;
    const treffer = gebiet(plz);
    const vollstaendig = /^\d{5}$/.test(plz);

    return (
        <Schritt
            nummer={3}
            gesamt={SCHRITTE_GESAMT}
            titel={SCHRITT_TITEL[2]}
            frage="Wo soll die Anlage hin?"
            unterzeile="Die Postleitzahl genügt — Straße und Hausnummer brauchen wir erst für das Angebot."
        >
            <label className="block">
                <span className="sr-only">Postleitzahl</span>
                <div className="flex items-center gap-3 rounded-[0.5rem] border-2 border-[rgba(15,40,80,0.12)] bg-white px-4 focus-within:border-navy">
                    <MapPin className="h-5 w-5 flex-shrink-0 text-amber" aria-hidden />
                    <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        maxLength={5}
                        placeholder="z. B. 41539"
                        value={plz}
                        onChange={(e) => store.setzeWert('plz', e.target.value.replace(/\D/g, '').slice(0, 5))}
                        className="min-h-[56px] w-full bg-transparent text-lg font-semibold tracking-wide text-navy placeholder:font-normal placeholder:text-steel/60 focus:outline-none"
                    />
                </div>
            </label>

            {vollstaendig && treffer && (
                <MicroFeedback>
                    <div className="flex items-start gap-3">
                        <Image
                            src={SITE.portrait}
                            alt={`${SITE.inhaber}, Inhaber von ${SITE.firma}`}
                            width={48}
                            height={48}
                            className="h-12 w-12 flex-shrink-0 rounded-full object-cover object-top"
                        />
                        <div>
                            <strong>
                                {treffer.ort}
                                {treffer.ort === SITE.ort ? ' — das ist unser Zuhause.' : ' — da sind wir regelmäßig.'}
                            </strong>{' '}
                            Dein Ansprechpartner wäre {SITE.inhaber} persönlich, aus {SITE.ort}.
                        </div>
                    </div>
                </MicroFeedback>
            )}

            {vollstaendig && !treffer && (
                <MicroFeedback>
                    {inNrw(plz) ? (
                        <>
                            Das liegt außerhalb unseres üblichen Umkreises, ist aber machbar — wir sagen
                            dir im Angebot ehrlich, ob sich die Anfahrt für dich rechnet.
                        </>
                    ) : (
                        <>
                            <strong>Ehrliche Antwort:</strong> So weit fahren wir nicht. Wir montieren im
                            Rheinland rund um {SITE.ort}. Du bekommst von uns kein Angebot, das wir nicht
                            halten können.
                        </>
                    )}
                </MicroFeedback>
            )}

            <Weiter
                onClick={() => {
                    track('wizard_step', { schritt: 3, plz_gebiet: treffer?.ort ?? (inNrw(plz) ? 'nrw' : 'ausserhalb') });
                    store.weiter();
                }}
                disabled={!vollstaendig}
            />
        </Schritt>
    );
}
