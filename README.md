# Website Sol-Energy24

Next.js 16, React 19, Tailwind 4. Läuft als ein Node-Prozess hinter einem Webserver.
Keine Datenbank, keine Cookies, keine Reichweitenmessung, keine Aufrufe an fremde Server im Browser.

Fast alle Seiten sind fertiges HTML. Node braucht es für die Formulare (Versand per Mail),
die Bildverkleinerung und die Weiterleitungen.

## Voraussetzungen

- Node.js 22 oder neuer
- nginx oder Apache mit HTTPS davor
- Ausgehend erlaubt: `smtp.gmail.com`, Port 465
- Zum Bauen rund 2 GB freier Arbeitsspeicher

## Installation

```bash
git clone <Adresse dieses Repos> /var/www/sol-energy24
cd /var/www/sol-energy24
npm ci
cp .env.example .env.production && chmod 600 .env.production   # Werte eintragen
npm run check:livegang                                         # meldet, was noch fehlt
npm run build
PORT=3000 HOSTNAME=127.0.0.1 npm start
```

Das Passwort für den Mailversand steht nicht im Repo. Es wird getrennt übergeben.

**Vor dem ersten Bauen:** `HOSTER` in `src/config/site.ts` ausfüllen. Name und Anschrift
erscheinen in der Datenschutzerklärung.

## Dauerbetrieb mit systemd

`/etc/systemd/system/sol-energy24.service`, der Benutzer `sol` braucht Schreibrecht auf `.next`:

```ini
[Unit]
Description=Website Sol-Energy24
After=network.target

[Service]
User=sol
WorkingDirectory=/var/www/sol-energy24
Environment=NODE_ENV=production PORT=3000 HOSTNAME=127.0.0.1
ExecStart=/usr/bin/node .next/standalone/server.js
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
systemctl daemon-reload && systemctl enable --now sol-energy24
```

Gibt die Hosting-Oberfläche den Port vor (Variable `PORT`), diesen übernehmen und als
Startbefehl `npm start` eintragen.

## nginx

```nginx
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name sol-energy24.de;
    # ssl_certificate und ssl_certificate_key eintragen

    client_max_body_size 5m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_read_timeout 60s;
    }
}
```

Dazu `http` auf `https` und `www.sol-energy24.de` auf `sol-energy24.de` umleiten (301).

**Wichtig für die Sicherheit:**

- `X-Forwarded-For` muss gesetzt sein. Daran erkennt die Seite den Anschluss und bremst
  Formular-Missbrauch (5 Anfragen je 10 Minuten, `src/lib/ip-bremse.ts`).
- Port 3000 darf von außen nicht erreichbar sein.
- Nur einen Prozess starten, der Zähler liegt im Arbeitsspeicher.
- Sicherheits-Header setzt die Seite selbst (`next.config.ts`), im Webserver nicht doppelt setzen.
- Die Zugriffslogs enthalten IP-Adressen. Nach kurzer Zeit löschen lassen, so steht es in der
  Datenschutzerklärung.

## Aktualisieren

```bash
git pull && npm ci && npm run build && systemctl restart sol-energy24
```

Der Build ersetzt die laufenden Dateien, die Seite ist dabei kurz nicht vollständig erreichbar.

## Prüfen

```bash
npm run lint
npm test                 # verschickt nichts
npm run check:motion
npm run check:livegang
```

Nach dem Livegang jedes Formular einmal echt absenden: Energie-Check, Gewerbe-Anfrage,
Bestpreis mit PDF. Die Anfrage muss im Postfach ankommen, die Bestätigung beim Absender.
Im Log steht je Anfrage eine Zeile `[mail] …: Benachrichtigung raus`.

## Wo steht was

| Was | Datei |
| --- | --- |
| Firmendaten, Hoster, Preise, Freigabeschalter | `src/config/site.ts` |
| Ortsseiten | `src/config/orte.ts` |
| Mailversand | `src/lib/mail/` |
| Schutz der Formulare | `src/lib/schutz.ts`, `src/lib/ip-bremse.ts`, `src/lib/eingangs-falle.ts` |
| Weiterleitungen, Sicherheits-Header | `next.config.ts` |

## Rechte

Alle Rechte vorbehalten. Der Code ist öffentlich einsehbar, damit ist keine Lizenz zur
Weiterverwendung verbunden. Das gilt auch für Texte, Bilder und Marken.
Die Schriften Lato und Inter stehen unter der SIL Open Font License.
