# holsten-times.de — #KeinMief

Kampagnenseite für frische Luft in der Holstenstraße Lübeck. Gebaut mit Astro 6 und Tailwind CSS 4.

Die Seite ersetzt die frühere WordPress-Seite („Nachbarschaftszeitung“) und konzentriert sich auf die
Küchenabluft des Restaurants Hanoi Flame (Holstenstraße 11): was passiert ist, was man tun kann, an wen man
sich wendet.

## Seiten

| Pfad | Inhalt |
|---|---|
| `/` | #KeinMief: Hero, Fakten, Problem, drei Schritte, Chronik-Auszug |
| `/chronik/` | „Hanoi Flame – viel Rauch um nichts?“ (Chronik mit beiden E-Mails im Wortlaut) |
| `/beschwerde/` | Vier Musterbriefe zum Kopieren oder direkt per E-Mail öffnen |
| `/aemter/` | Sechs E-Mail-Adressen von Ämtern und Stellen |
| `/beweise/` | Geruchsprotokoll, CSV-Vorlage, Foto-Tipps, Intensitäts-Skala |
| `/muell/` | Müll am Petrikirchhof (Beitrag und Fotos) |
| `/impressum/`, `/datenschutz/` | Rechtstexte |

## Inhalt ändern

- **Ämter-Adressen und Musterbriefe:** `src/data/site.ts` (`aemter`, `briefe`) — die Mailto-Links werden
  automatisch gebaut.
- **Texte der Seiten:** `src/pages/*.astro`.
- **Redirects alter WordPress-URLs:** `public/.htaccess` (301-Regeln, z. B. `/mief/` → `/`).

## Entwicklung

```bash
npm install
npm run dev      # lokal
npm run build    # → dist/ (9 Seiten + sitemap.xml + .htaccess)
```

Node 22, Astro 6.1.4, Tailwind 4.2.2, Anton + Inter Variable (selbst gehostet, über `@fontsource`).

## Datenschutz und Analytics

Ohne Zustimmung: keine Cookies, kein Tracking, keine Drittanbieter-Inhalte. Schriften kommen vom eigenen
Server. Google Analytics 4 ist mit Consent-Gate vorbereitet (`ga4Id` in `src/data/site.ts`): leer = kein
Tracking; mit `G-…` lädt gtag.js erst nach „Ja, erlauben“, Widerruf über „Tracking-Einstellungen“ im Footer.
Der Abschnitt in `/datenschutz/` erscheint automatisch, sobald eine ID gesetzt ist.

## Deploy

Push auf `main` → GitHub Action (`.github/workflows/deploy.yml`) → rsync auf Hostinger
(`domains/holsten-times.de/public_html/`), danach Live-Check der Hauptseiten und Redirects.

Backups der alten WordPress-Seite liegen auf Hostinger unter `~/backups/`
(`holsten-times-de-2026-12-29.tar.gz`, `holsten-times-db-2026-12-29.sql.gz`).
Der Rohstand (REST-Export, Uploads) liegt lokal in `original/` (gitignoriert).
