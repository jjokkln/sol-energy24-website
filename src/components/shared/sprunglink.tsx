// Sprunglink „Zum Inhalt springen“: erstes fokussierbares Element der Seite, sichtbar nur bei
// Tastaturfokus (WCAG 2.4.1). Einbau als erstes Element in <body>; `ziel` ist die id
// von <main>.   <Sprunglink ziel="hauptbereich" />
// Läuft mit und ohne Tailwind. Farben inline, damit eine globale Linkfarbe sie nicht überschreibt.
const STIL = `@layer components{
.gc-sprung{position:fixed;top:.75rem;left:.75rem;z-index:9999;padding:.75rem 1.25rem;border-radius:.25rem;font-size:1rem;font-weight:600;line-height:1.5;text-decoration:none;outline:2px solid #fff;outline-offset:-4px;box-shadow:0 0 0 2px #111}
.gc-sprung:not(:focus){transform:translateY(-300%)}
@media print{.gc-sprung{display:none}}
}`

export function Sprunglink({ ziel, text = 'Zum Inhalt springen' }: { ziel: string; text?: string }) {
  return (
    <>
      <style href="gc-sprunglink" precedence="default">
        {STIL}
      </style>
      <a href={`#${ziel}`} className="gc-sprung" style={{ color: '#fff', background: '#111' }}>
        {text}
      </a>
    </>
  )
}
