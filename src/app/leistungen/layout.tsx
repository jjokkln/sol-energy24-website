import type { Metadata } from 'next';

// Die Seite ist eine Client-Komponente, deshalb stehen Titel und Beschreibung hier.
export const metadata: Metadata = {
    title: 'Unsere Leistungen | Sol-Energy24',
    description: 'Von der Beratung bis zur fertigen Anlage: die Leistungen von Sol-Energy24 aus Dormagen.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
