'use client';

import React from 'react';
import { PiggyBank, ShieldCheck, Thermometer, Snowflake, Car, MessageCircle } from 'lucide-react';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { LABEL, SCHRITTE_GESAMT, SCHRITT_TITEL } from '@/lib/energie-check/constants';
import { Option, Schritt, Weiter } from '../ui';
import { track } from '@/lib/tracking';
import type { Ziel } from '@/lib/energie-check/types';

const ZIELE: { id: Ziel; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'kosten', icon: PiggyBank },
    { id: 'unabhaengigkeit', icon: ShieldCheck },
    { id: 'heizung', icon: Thermometer },
    { id: 'sommer', icon: Snowflake },
    { id: 'eauto', icon: Car },
    { id: 'beratung', icon: MessageCircle },
];

const MAX = 2;

export function Schritt5Ziel() {
    const store = useEnergieCheckStore();

    function umschalten(id: Ziel) {
        const gewaehlt = store.ziele.includes(id);
        if (gewaehlt) {
            store.setzeWert('ziele', store.ziele.filter((z) => z !== id));
            return;
        }
        // Bei der dritten Wahl fällt die älteste heraus, statt den Klick zu
        // schlucken — ein Button, der nicht reagiert, wirkt kaputt.
        const neu = [...store.ziele, id].slice(-MAX);
        store.setzeWert('ziele', neu);
    }

    return (
        <Schritt
            nummer={5}
            gesamt={SCHRITTE_GESAMT}
            titel={SCHRITT_TITEL[4]}
            frage="Was ist dir am wichtigsten?"
            unterzeile={`Bis zu ${MAX} Antworten — danach zeigen wir dir, was daraus folgt.`}
        >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ZIELE.map(({ id, icon }) => (
                    <Option
                        key={id}
                        label={LABEL.ziele[id]}
                        icon={icon}
                        mehrfach
                        selected={store.ziele.includes(id)}
                        onClick={() => umschalten(id)}
                    />
                ))}
            </div>

            <Weiter
                onClick={() => {
                    track('wizard_step', { schritt: 5, ziele: store.ziele });
                    store.gewerkeVorbelegen();
                    store.weiter();
                }}
                disabled={store.ziele.length === 0}
            >
                Meine Empfehlung ansehen
            </Weiter>
        </Schritt>
    );
}
