'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { auftritt } from '@/lib/motion/presets';
import { Check, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Auswahlkachel. Mindestens 48 px hoch — Daumenziel, kein Mausziel. */
export function Option({
    label,
    hinweis,
    icon: Icon,
    selected,
    onClick,
    mehrfach,
    className,
}: {
    label: string;
    hinweis?: string;
    icon?: React.ComponentType<{ className?: string }>;
    selected?: boolean;
    onClick: () => void;
    mehrfach?: boolean;
    className?: string;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={selected}
            className={cn(
                'group flex min-h-[56px] w-full items-center gap-3 rounded-[0.5rem] border-2 bg-white px-4 py-3 text-left transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2',
                selected
                    ? 'border-navy bg-pearl shadow-sm'
                    : 'border-[rgba(15,40,80,0.12)] hover:border-amber/60 hover:shadow-sm',
                className,
            )}
        >
            {Icon && (
                <span
                    className={cn(
                        'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[0.4rem] transition-colors',
                        selected ? 'bg-navy text-white' : 'bg-pearl text-navy',
                    )}
                >
                    <Icon className="h-4.5 w-4.5" />
                </span>
            )}
            <span className="flex-1">
                <span className="block font-semibold leading-tight text-navy">{label}</span>
                {hinweis && <span className="mt-0.5 block text-xs text-steel">{hinweis}</span>}
            </span>
            {mehrfach && (
                <span
                    className={cn(
                        'flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-[0.25rem] border-2',
                        selected ? 'border-navy bg-navy text-white' : 'border-[rgba(15,40,80,0.2)]',
                    )}
                >
                    {selected && <Check className="h-3.5 w-3.5" />}
                </span>
            )}
        </button>
    );
}

/** Rahmen eines Schritts: Schrittangabe, Frage, Inhalt. */
export function Schritt({
    nummer,
    gesamt,
    titel,
    frage,
    unterzeile,
    children,
}: {
    nummer: number;
    gesamt: number;
    titel: string;
    frage: string;
    unterzeile?: string;
    children: React.ReactNode;
}) {
    return (
        <motion.div
            {...auftritt()}
            className="flex w-full flex-col"
        >
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-ink">
                Schritt {nummer} von {gesamt}: {titel}
            </p>
            <h2 className="font-heading mt-2 text-xl font-bold leading-tight text-navy sm:text-2xl">
                {frage}
            </h2>
            {unterzeile && <p className="mt-2 text-sm text-steel">{unterzeile}</p>}
            <div className="mt-5">{children}</div>
        </motion.div>
    );
}

/** Sofortige Rückmeldung, die ohne Weiterklick einrutscht. */
export function MicroFeedback({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            {...auftritt()}
            className="overflow-hidden"
        >
            <div className="mt-4 flex gap-3 rounded-[0.5rem] border border-amber/40 bg-amber/10 p-4">
                <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber" aria-hidden />
                <div className="text-sm leading-relaxed text-navy">{children}</div>
            </div>
        </motion.div>
    );
}

/** Weiter-Button, einheitlich über alle Schritte. */
export function Weiter({
    onClick,
    disabled,
    children = 'Weiter',
}: {
    onClick: () => void;
    disabled?: boolean;
    children?: React.ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={cn(
                'mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-[0.5rem] px-8 text-base font-bold transition-all sm:w-auto',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2',
                disabled
                    ? 'cursor-not-allowed bg-[rgba(15,40,80,0.08)] text-steel'
                    : 'btn-premium hover:scale-[1.01]',
            )}
        >
            {children}
        </button>
    );
}
