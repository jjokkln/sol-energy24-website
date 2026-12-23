import UeberUnsClient from './UeberUnsClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Über Uns | Sol-Energy24',
    description: 'Dein regionaler Solarteur aus Dormagen. Persönliche Beratung, eigene Montageteams und Premium-Qualität für deine Photovoltaikanlage.',
};

export default function UeberUnsPage() {
    return <UeberUnsClient />;
}
