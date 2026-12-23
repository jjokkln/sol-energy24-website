import type { Metadata } from 'next';

// Die Seite ist eine Client-Komponente, deshalb stehen Titel und Beschreibung hier.
export const metadata: Metadata = {
    title: 'Gewerbliche Solarlösungen | Sol-Energy24',
    description: 'PV-Anlagen für Lagerhallen, Produktionsstätten und Bürogebäude von Sol-Energy24 aus Dormagen.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
