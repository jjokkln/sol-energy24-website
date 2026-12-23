import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';
import { empfohleneGewerke } from '@/lib/energie-check/crosssell';
import { SCHRITTE_GESAMT } from '@/lib/energie-check/constants';
import type { EnergieCheckDaten, Einstieg, Gewerke, GewerkId } from '@/lib/energie-check/types';

/** Speicher, der nur schreibt, solange `hatFortschritt` gesetzt ist, und sonst löscht. */
function nurMitFortschritt(speicher: Storage): StateStorage {
    return {
        getItem: (name) => speicher.getItem(name),
        removeItem: (name) => speicher.removeItem(name),
        setItem: (name, wert) => {
            let fortschritt = false;
            try {
                fortschritt = JSON.parse(wert)?.state?.hatFortschritt === true;
            } catch {
                fortschritt = false;
            }
            if (fortschritt) speicher.setItem(name, wert);
            else speicher.removeItem(name);
        },
    };
}

interface EnergieCheckState extends EnergieCheckDaten {
    currentStep: number;
    /** true, sobald der gespeicherte Stand aus dem Browser geladen wurde. */
    hydriert: boolean;
    /** Der Besucher hat auf dieser Seite schon einmal etwas beantwortet. */
    hatFortschritt: boolean;
    /** Gewerke wurden in Schritt 6 einmal vorbelegt — danach gilt die Wahl des Nutzers. */
    gewerkeVorbelegt: boolean;
    /** Angenommene Cross-Sell-Vorschläge, für den Lead-Datensatz. */
    angenommeneVorschlaege: string[];

    setzeWert: <K extends keyof EnergieCheckDaten>(feld: K, wert: EnergieCheckDaten[K]) => void;
    markiereHydriert: () => void;
    setzeGewerk: (gewerk: GewerkId, aktiv: boolean) => void;
    vorschlagAnnehmen: (id: string, gewerk: GewerkId) => void;
    setzeEinstieg: (einstieg: Einstieg) => void;
    uebernehmeRechner: (werte: { verbrauchKwh?: number; strompreis?: number; paket?: string }) => void;
    gewerkeVorbelegen: () => void;

    setStep: (schritt: number) => void;
    weiter: () => void;
    zurueck: () => void;
    neuStarten: () => void;
}

const LEERE_GEWERKE: Gewerke = {
    pv: false,
    speicher: false,
    wallbox: false,
    notstrom: false,
    waermepumpe: false,
    klima: false,
};

const START: EnergieCheckDaten = {
    einstieg: 'pv',
    stromkosten: '',
    gebaeudetyp: '',
    wohnstatus: '',
    plz: '',
    heizung: '',
    pvBestand: '',
    eauto: '',
    klimaBestand: '',
    anlagenGroesse: '',
    raeume: '',
    ziele: [],
    gewerke: { ...LEERE_GEWERKE },
    vorname: '',
    nachname: '',
    email: '',
    telefon: '',
    verbrauchKwh: null,
    strompreis: null,
    paket: null,
};

export const useEnergieCheckStore = create<EnergieCheckState>()(
    persist(
        (set, get) => ({
            ...START,
            currentStep: 1,
            hydriert: false,
            hatFortschritt: false,
            gewerkeVorbelegt: false,
            angenommeneVorschlaege: [],

            setzeWert: (feld, wert) =>
                set({ [feld]: wert, hatFortschritt: true } as Partial<EnergieCheckState>),

            markiereHydriert: () => set({ hydriert: true }),

            setzeGewerk: (gewerk, aktiv) =>
                set((s) => ({ gewerke: { ...s.gewerke, [gewerk]: aktiv } })),

            vorschlagAnnehmen: (id, gewerk) =>
                set((s) => ({
                    gewerke: { ...s.gewerke, [gewerk]: true },
                    angenommeneVorschlaege: s.angenommeneVorschlaege.includes(id)
                        ? s.angenommeneVorschlaege
                        : [...s.angenommeneVorschlaege, id],
                })),

            setzeEinstieg: (einstieg) => set({ einstieg }),

            uebernehmeRechner: (werte) =>
                set({
                    verbrauchKwh: werte.verbrauchKwh ?? null,
                    strompreis: werte.strompreis ?? null,
                    paket: werte.paket ?? null,
                    hatFortschritt: true,
                }),

            /**
             * Vorauswahl der Gewerke — genau einmal. Danach entscheidet der
             * Besucher; ein erneuter Aufruf würde seine Abwahl überschreiben.
             */
            gewerkeVorbelegen: () => {
                if (get().gewerkeVorbelegt) return;
                set({ gewerke: empfohleneGewerke(get()), gewerkeVorbelegt: true });
            },

            setStep: (schritt) =>
                set({ currentStep: Math.min(Math.max(1, schritt), SCHRITTE_GESAMT) }),
            weiter: () =>
                set((s) => ({
                    currentStep: Math.min(s.currentStep + 1, SCHRITTE_GESAMT),
                    hatFortschritt: true,
                })),
            zurueck: () => set((s) => ({ currentStep: Math.max(1, s.currentStep - 1) })),

            neuStarten: () =>
                set({
                    ...START,
                    einstieg: get().einstieg,
                    currentStep: 1,
                    hatFortschritt: false,
                    gewerkeVorbelegt: false,
                    angenommeneVorschlaege: [],
                }),
        }),
        {
            name: 'sol-energie-check',
            // Erst schreiben, wenn der Besucher etwas eingegeben hat (Rechtscheck
            // 2026-11-23): Vorher legte schon das Laden von `/` einen Eintrag an,
            // ohne Nutzeraktion trägt § 25 Abs. 2 Nr. 2 TDDDG das nicht.
            // „Neu starten“ löscht den Eintrag wieder.
            storage: createJSONStorage(() => nurMitFortschritt(localStorage)),
            version: 1,
            /**
             * Was gespeichert wird, steht hier einzeln — Kontaktdaten bewusst
             * nicht. Der Fortschritt soll einen Reload überleben, die
             * Mailadresse muss dafür nicht im Browser liegen bleiben. Ein neues
             * Feld wird nur gespeichert, wenn es hier eingetragen wird.
             */
            partialize: (s) => ({
                einstieg: s.einstieg,
                stromkosten: s.stromkosten,
                gebaeudetyp: s.gebaeudetyp,
                wohnstatus: s.wohnstatus,
                plz: s.plz,
                heizung: s.heizung,
                pvBestand: s.pvBestand,
                eauto: s.eauto,
                klimaBestand: s.klimaBestand,
                anlagenGroesse: s.anlagenGroesse,
                raeume: s.raeume,
                ziele: s.ziele,
                gewerke: s.gewerke,
                verbrauchKwh: s.verbrauchKwh,
                strompreis: s.strompreis,
                paket: s.paket,
                currentStep: s.currentStep,
                hatFortschritt: s.hatFortschritt,
                gewerkeVorbelegt: s.gewerkeVorbelegt,
                angenommeneVorschlaege: s.angenommeneVorschlaege,
            }),
            onRehydrateStorage: () => (state) => {
                state?.markiereHydriert();
            },
        },
    ),
);
