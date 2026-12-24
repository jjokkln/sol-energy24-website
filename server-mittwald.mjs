// Startdatei für Mittwald (Kundencenter / Agenturserver).
// Dort steht in PORT der Pfad eines Unix-Sockets. Der Standalone-Server von Next
// liest PORT als Zahl und würde stattdessen auf 3000 lauschen, die Seite wäre nicht erreichbar.
// Eine normale Portnummer funktioniert weiterhin, zum Beispiel lokal.
import { createServer } from 'node:http';
import { lstatSync, unlinkSync } from 'node:fs';
import { connect } from 'node:net';
import next from 'next';

process.env.NODE_ENV = 'production';
process.chdir(import.meta.dirname);

const ziel = process.env.PORT?.trim() || '3000';
const istPort = /^\d+$/.test(ziel);

/** Entfernt einen Socket, der nach einem Absturz liegen geblieben ist. Einen aktiven nie. */
async function raeumeSocket(pfad) {
    let art;
    try {
        art = lstatSync(pfad);
    } catch {
        return;
    }
    if (!art.isSocket()) throw new Error(`PORT zeigt auf eine Datei, die kein Socket ist: ${pfad}`);
    const aktiv = await new Promise((fertig) => {
        const probe = connect(pfad);
        probe.once('connect', () => { probe.destroy(); fertig(true); });
        probe.once('error', () => fertig(false));
    });
    if (aktiv) throw new Error('Es läuft bereits ein Prozess auf diesem Socket.');
    unlinkSync(pfad);
}

const app = next({ dev: false, dir: import.meta.dirname, hostname: 'localhost', port: istPort ? Number(ziel) : 3000 });
await app.prepare();
const bearbeite = app.getRequestHandler();
const server = createServer((req, res) => bearbeite(req, res));

server.on('error', (fehler) => {
    console.error('[start]', fehler.message);
    process.exit(1);
});

if (istPort) {
    server.listen(Number(ziel), '127.0.0.1', () => console.log(`[start] bereit auf Port ${ziel}`));
} else {
    await raeumeSocket(ziel);
    server.listen(ziel, () => console.log('[start] bereit auf dem Socket'));
}

for (const signal of ['SIGTERM', 'SIGINT']) {
    process.on(signal, () => {
        server.close(() => process.exit(0));
        server.closeIdleConnections();
        setTimeout(() => process.exit(0), 10_000).unref();
    });
}
