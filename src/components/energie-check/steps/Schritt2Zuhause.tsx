'use client';

import React from 'react';
import { Home, Building2, Factory, Rows3, KeyRound, HardHat, Search, Building } from 'lucide-react';
import { useEnergieCheckStore } from '@/store/useEnergieCheckStore';
import { LABEL, SCHRITTE_GESAMT, SCHRITT_TITEL } from '@/lib/energie-check/constants';
import { Option, Schritt, Weiter } from '../ui';
import { track } from '@/lib/tracking';
import type { Gebaeudetyp, Wohnstatus } from '@/lib/energie-check/types';

const GEBAEUDE: { id: Gebaeudetyp; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'efh', icon: Home },
    { id: 'dhh', icon: Building },
    { id: 'reihenhaus', icon: Rows3 },
    { id: 'mfh', icon: Building2 },
    { id: 'gewerbe', icon: Factory },
];

const STATUS: { id: Wohnstatus; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'eigentuemer', icon: KeyRound },
    { id: 'neubau', icon: HardHat },
    { id: 'kaufplan', icon: Search },
    { id: 'miete', icon: Building2 },
];

export function Schritt2Zuhause() {
    const store = useEnergieCheckStore();
    const vollstaendig = !!store.gebaeudetyp && !!store.wohnstatus;

    return (
        <Schritt
            nummer={2}
            gesamt={SCHRITTE_GESAMT}
            titel={SCHRITT_TITEL[1]}
            frage="Erzähl uns kurz von deinem Zuhause."
            unterzeile="Damit die Auslegung zu deinem Dach passt und nicht zu einem Durchschnittshaus."
        >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {GEBAEUDE.map(({ id, icon }) => (
                    <Option
                        key={id}
                        label={LABEL.gebaeudetyp[id]}
                        icon={icon}
                        selected={store.gebaeudetyp === id}
                        onClick={() => store.setzeWert('gebaeudetyp', id)}
                        className={id === 'gewerbe' ? 'sm:col-span-2' : undefined}
                    />
                ))}
            </div>

            <p className="mt-6 mb-2 text-sm font-semibold text-navy">Und wie wohnst du dort?</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {STATUS.map(({ id, icon }) => (
                    <Option
                        key={id}
                        label={LABEL.wohnstatus[id]}
                        icon={icon}
                        selected={store.wohnstatus === id}
                        onClick={() => store.setzeWert('wohnstatus', id)}
                    />
                ))}
            </div>

            <Weiter
                onClick={() => {
                    track('wizard_step', {
                        schritt: 2,
                        gebaeudetyp: store.gebaeudetyp,
                        wohnstatus: store.wohnstatus,
                    });
                    store.weiter();
                }}
                disabled={!vollstaendig}
            />
        </Schritt>
    );
}
