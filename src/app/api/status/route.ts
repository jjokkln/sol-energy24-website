import { NextResponse } from 'next/server';
import { stoerungen } from '@/lib/mail/melden';

export const dynamic = 'force-dynamic';

/** Für einen Überwachungsdienst: 200, wenn alles läuft, sonst 503 mit Stichworten. Keine Kundendaten. */
export async function GET() {
    const gruende = await stoerungen();
    return NextResponse.json(
        { ok: gruende.length === 0, gruende },
        { status: gruende.length ? 503 : 200, headers: { 'Cache-Control': 'no-store' } },
    );
}
