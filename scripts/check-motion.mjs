#!/usr/bin/env node
// check:motion — hält das Motion-Set ehrlich. Zwei Prüfungen, beide laut:
//
// 1. Die Tokens in src/lib/motion/tokens.ts und in src/app/globals.css
//    sind gleich. (Zwei Stellen für eine Wahrheit — eine davon driftet sonst.)
// 2. Außerhalb des Sets steht keine Bewegung mit eigenen Zahlen:
//    kein `duration: 0.6`, kein `delay: 0.3`, kein `y: 20`, kein `ease: "easeOut"`,
//    keine Tailwind-Klasse `duration-300`. Wer eine Ausnahme braucht, schreibt
//    `// motion-ausnahme: <Grund>` in dieselbe oder die Zeile darüber —
//    ohne Grund zählt es nicht.
//
// Aufruf: npm run check:motion   (exit 1 bei jedem Fund)

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const TOKENS = join(ROOT, "src/lib/motion/tokens.ts");
const CSS = join(ROOT, "src/app/globals.css");
const SET_ORDNER = ["src/lib/motion", "src/components/motion"];

const fehler = [];

// ── 1. Tokens gegeneinander ────────────────────────────────────────────────
const ts = readFileSync(TOKENS, "utf8");
const css = readFileSync(CSS, "utf8");

function tsZahl(name) {
  const m = ts.match(new RegExp(`\\b${name}:\\s*([0-9.]+)`));
  return m ? Number(m[1]) : null;
}
function tsKurve(name) {
  const m = ts.match(new RegExp(`\\b${name}:\\s*\\[([^\\]]+)\\]`));
  return m ? m[1].split(",").map((x) => Number(x.trim())) : null;
}
function cssWert(varName) {
  const m = css.match(new RegExp(`${varName}:\\s*([^;]+);`));
  return m ? m[1].trim() : null;
}
function cssKurve(varName) {
  const v = cssWert(varName);
  const m = v && v.match(/cubic-bezier\(([^)]+)\)/);
  return m ? m[1].split(",").map((x) => Number(x.trim())) : null;
}
const gleich = (a, b) => a && b && a.length === b.length && a.every((x, i) => x === b[i]);

for (const d of ["kurz", "mittel", "lang"]) {
  const s = tsZahl(d);
  const c = cssWert(`--dauer-${d}`);
  if (s === null || c !== `${Math.round(s * 1000)}ms`) {
    fehler.push(`Token DAUER.${d} = ${s}s, CSS --dauer-${d} = ${c}`);
  }
}
for (const e of ["auftritt", "wechsel"]) {
  if (!gleich(tsKurve(e), cssKurve(`--ease-${e}`))) {
    fehler.push(`Token EASE.${e} = [${tsKurve(e)}], CSS --ease-${e} = [${cssKurve(`--ease-${e}`)}]`);
  }
}
const vs = tsZahl("VERSATZ") ?? (ts.match(/VERSATZ\s*=\s*([0-9.]+)/) || [])[1];
if (cssWert("--versatz") !== `${vs}px`) {
  fehler.push(`Token VERSATZ = ${vs}, CSS --versatz = ${cssWert("--versatz")}`);
}
if (cssWert("--default-transition-duration") !== cssWert("--dauer-kurz")) {
  fehler.push(`--default-transition-duration muss --dauer-kurz sein (${cssWert("--dauer-kurz")})`);
}
if (!gleich(cssKurve("--default-transition-timing-function"), cssKurve("--ease-auftritt"))) {
  fehler.push("--default-transition-timing-function muss --ease-auftritt sein");
}

// ── 2. Eigene Zahlen außerhalb des Sets ────────────────────────────────────
const MUSTER = [
  [/\b(duration|delay|staggerChildren|delayChildren):\s*-?[0-9.]+/, "feste Dauer/Verzögerung — Token oder Preset benutzen"],
  [/\bease:\s*(["'`]|\[)/, "eigene Kurve — EASE.* benutzen"],
  [/\b(initial|hidden|exit)\b[^\n]*\b(x|y):\s*-?[1-9][0-9.]*/, "eigener Versatz — einblenden()/auftritt() benutzen"],
  [/\bduration-[0-9]+\b/, "Tailwind-Dauer — weglassen (Standard = kurz) oder duration-(--dauer-mittel)"],
];

function* dateien(ordner) {
  for (const name of readdirSync(ordner)) {
    const p = join(ordner, name);
    if (statSync(p).isDirectory()) yield* dateien(p);
    else if (/\.(tsx?|jsx?)$/.test(name)) yield p;
  }
}

const funde = [];
for (const datei of dateien(join(ROOT, "src"))) {
  const rel = relative(ROOT, datei);
  if (SET_ORDNER.some((o) => rel.startsWith(o))) continue;
  if (rel.startsWith("src/app/admin")) continue; // interne Oberfläche, nicht Teil des Canons
  const zeilen = readFileSync(datei, "utf8").split("\n");
  zeilen.forEach((z, i) => {
    const ausnahme = /motion-ausnahme:\s*\S/.test(z) || /motion-ausnahme:\s*\S/.test(zeilen[i - 1] ?? "");
    if (ausnahme) return;
    for (const [re, grund] of MUSTER) {
      if (re.test(z)) funde.push(`${rel}:${i + 1}  ${grund}\n      ${z.trim().slice(0, 110)}`);
    }
  });
}

// ── Bericht ────────────────────────────────────────────────────────────────
if (fehler.length) {
  console.error(`✗ Tokens laufen auseinander (${fehler.length}):`);
  for (const f of fehler) console.error("  " + f);
}
if (funde.length) {
  console.error(`✗ Bewegung mit eigenen Zahlen außerhalb des Sets (${funde.length}):`);
  for (const f of funde) console.error("  " + f);
}
if (fehler.length || funde.length) process.exit(1);
console.log("✓ check:motion — Tokens deckungsgleich, keine eigenen Zahlen außerhalb des Sets");
