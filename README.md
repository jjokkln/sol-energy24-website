# Website Sol-Energy24

Next.js 16, React 19, Tailwind 4. Läuft als ein Node-Prozess hinter dem Webserver des Hostings.
Keine Datenbank (nur ein Zwischenspeicher für Anfragen), keine Cookies, keine Reichweitenmessung, keine Aufrufe an fremde Server im Browser.

Fast alle Seiten sind fertiges HTML. Node braucht es für die Formulare (Versand per Mail),
die Bildverkleinerung und die Weiterleitungen.

## Voraussetzungen

- Node.js 22 oder 24 als Dauerprozess, Zugang per SSH (Root ist nicht nötig)
- Ein Postfach auf `sol-energy24.de` für den Versand der Formulare
- Zum Bauen rund 2 GB freier Arbeitsspeicher

## Installation (Mittwald, Managed Hosting)

Node.js-App anlegen, dann per SSH im Verzeichnis der App:

```bash
git clone https://github.com/jjokkln/sol-energy24-website.git .
npm ci
cp .env.example .env.production && chmod 600 .env.production   # Werte eintragen
npm run check:livegang                                         # meldet, was noch fehlt
npm run build
```

- **Startbefehl:** `npm start`
- **Port:** kommt aus der Variable `PORT`, die das Hosting setzt. Nichts fest eintragen.
- **HTTPS:** übernimmt das Hosting, die App spricht intern HTTP.
- **Neustart und Logs:** `mittnitectl job restart <name>` und `mittnitectl job logs <name>`

Passwörter stehen nur in `.env.production` auf dem Server. Die Datei ist von Git ausgeschlossen.
Nach jeder Änderung daran neu bauen und neu starten.

## Mailversand

| Variable | Wert |
| --- | --- |
| `SMTP_HOST` | Postausgangsserver des neuen Postfachs |
| `SMTP_PORT` | 465 (TLS) oder 587 (STARTTLS) |
| `SMTP_BENUTZER` | Adresse des Postfachs, zugleich Absender |
| `SMTP_PASSWORT` | Passwort des Postfachs |
| `MAIL_EMPFAENGER` | `dr@danielrempe.de`, weitere mit Komma |
| `ANFRAGEN_ORDNER` | absoluter Pfad außerhalb des Projekts, z. B. `/home/<benutzer>/anfragen` |

Je Anfrage gehen zwei Mails raus: die Anfrage an `MAIL_EMPFAENGER` und eine Bestätigung an den
Besucher. SPF und DKIM der Domain müssen zum Postausgangsserver passen, sonst landen sie im Spam.
Antworten auf die Bestätigung gehen an `info@sol-energy24.de`, diese Adresse muss Mails empfangen.

## Damit keine Anfrage verloren geht

1. Jede Anfrage wird zuerst in `ANFRAGEN_ORDNER` abgelegt (eine Datei, nur für den App-Benutzer lesbar).
2. Danach geht sie per Mail raus. Hat jeder Empfänger sie, wird die Datei gelöscht.
3. Klappt es nicht, sendet die App von selbst nach: eine Stunde lang alle 5 Minuten, danach stündlich,
   auch nach einem Neustart.
4. Spamverdacht wird nicht verworfen, sondern im Betreff mit `[Spamverdacht]` markiert.

**Überwachung:** `https://sol-energy24.de/api/status` antwortet mit 200, wenn alles läuft, und mit 503,
wenn der Versand nicht eingerichtet ist, der Ordner nicht nutzbar ist oder eine Anfrage länger als
15 Minuten wartet. Bitte alle 5 Minuten von einem Überwachungsdienst abfragen lassen. Die Adresse
zeigt keine Kundendaten.

Der Ordner muss Neustarts und Updates überstehen. Er enthält Kundendaten: nicht ins Web-Verzeichnis,
nicht in Git.

## Bitte prüfen

- **Kommt die echte Besucheradresse an?** Die Seite bremst Formular-Missbrauch auf 5 Anfragen je
  10 Minuten und Anschluss. Dafür liest sie `X-Forwarded-For` (`src/lib/ip-bremse.ts`). Steht im Log
  `[schutz] Keine Besucheradresse`, fehlt der Header. Dann teilen sich alle Besucher einen Zähler (60).
- **Nur ein Prozess.** Der Zähler liegt im Arbeitsspeicher.
- **Upload bis 5 MB** muss durchgehen (Bestpreis-Formular mit PDF).
- **Weiterleitung** von `http` auf `https` und von `www.sol-energy24.de` auf `sol-energy24.de` (301).
- **Sicherheits-Header** setzt die App selbst (`next.config.ts`), nicht doppelt setzen.
- **Zugriffslogs** nach kurzer Zeit löschen lassen, so steht es in der Datenschutzerklärung.
- **`HOSTER`** in `src/config/site.ts`: Firma, Anschrift und Serverstandort bestätigen.

## Aktualisieren

```bash
git pull && npm ci && npm run build && mittnitectl job restart <name>
```

Der Build ersetzt die laufenden Dateien, die Seite ist dabei kurz nicht vollständig erreichbar.

## Prüfen

```bash
npm run lint
npm test                 # verschickt nichts
npm run check:motion
npm run check:livegang
```

Nach dem Livegang jedes Formular einmal echt absenden (`ANFRAGEN_ORDNER` ist danach wieder leer): Energie-Check, Gewerbe-Anfrage,
Bestpreis mit PDF. Die Anfrage muss im Postfach ankommen, die Bestätigung beim Absender.
Im Log steht je Anfrage eine Zeile `[mail] …: Benachrichtigung raus`.

## Wo steht was

| Was | Datei |
| --- | --- |
| Firmendaten, Hoster, Preise, Freigabeschalter | `src/config/site.ts` |
| Ortsseiten | `src/config/orte.ts` |
| Mailversand | `src/lib/mail/` |
| Zwischenspeicher und Nachsenden | `src/lib/postausgang/`, `src/lib/mail/melden.ts`, `src/instrumentation.ts` |
| Schutz der Formulare | `src/lib/schutz.ts`, `src/lib/ip-bremse.ts`, `src/lib/eingangs-falle.ts` |
| Weiterleitungen, Sicherheits-Header | `next.config.ts` |

## Rechte

Alle Rechte vorbehalten. Der Code ist öffentlich einsehbar, damit ist keine Lizenz zur
Weiterverwendung verbunden. Das gilt auch für Texte, Bilder und Marken.
Die Schriften Lato und Inter stehen unter der SIL Open Font License.
