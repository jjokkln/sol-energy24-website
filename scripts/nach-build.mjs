// Next legt Bilder und statische Dateien nicht selbst in den Standalone-Ordner.
import { cpSync } from 'node:fs';

cpSync('public', '.next/standalone/public', { recursive: true });
cpSync('.next/static', '.next/standalone/.next/static', { recursive: true });
console.log('Fertig. Start: npm start');
