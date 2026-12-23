import type { Metadata } from 'next';

// Die Seite ist eine Client-Komponente, deshalb stehen Titel und Beschreibung hier.
export const metadata: Metadata = {
    title: 'Förderung & Finanzierung für Photovoltaik | Sol-Energy24',
    description: 'Förderungen und Steuervergünstigungen für deine Solaranlage im Überblick, von Sol-Energy24 aus Dormagen.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
