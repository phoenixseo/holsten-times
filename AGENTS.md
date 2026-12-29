---
owner: frank
typ: privat
art: website
status: aktiv
stand: 2026-12-29
live: https://holsten-times.de/
---

# AGENTS.md — Holsten-Times (#KeinMief)

## Was die Seite ist

**Holsten-Times** ist Franks eigene, private Website — seit 29.12.2026 eine **Kampagnenseite für
#KeinMief** („Für frische Luft in der Holstenstraße“). Anlass: die Küchenabluft des Restaurants
**Hanoi Flame** (Holstenstraße 11, 23552 Lübeck), die seit 06.07.2024 in ~2 m Höhe über Terrassen
und Fenster der Nachbarschaft bläst. Kein Kunde, kein Auftrag: Betreiber und redaktionell
Verantwortlicher ist Frank Pfabigan, Holstenstraße 9, info@holsten-times.de.

Die frühere Idee „Nachbarschaftszeitung“ ist am 29.12.2026 beendet (niemand fand sich zum Mitschreiben,
Frank hat keine Zeit). Die alte WordPress-Seite wurde nach Übernahme der relevanten Inhalte durch eine
**statische Astro-Seite** ersetzt (GitHub `phoenixseo/holsten-times`, öffentlich).

## Seiten (Astro 6.1.4 + Tailwind 4.2.2, Anton + Inter selbst gehostet)

| Pfad | Inhalt |
|---|---|
| `/` | Hero „Kein Mief.“, Faktenleiste, Problem, 3 Schritte, Chronik-Auszug, CTA, „Wer steckt dahinter“ |
| `/beschwerde/` | 4 Musterbriefe (Kopieren-Button, „E-Mail öffnen“ = mailto an unv@luebeck.de, CC ordnungsamt@luebeck.de) |
| `/aemter/` | 6 E-Mail-Adressen (Amt / Bürgermeister / Anliegenmanagement / Entsorgungsbetriebe) |
| `/beweise/` | Geruchsprotokoll, CSV-Vorlage, Foto-Tipps, Intensitäts-Skala, Protokoll-Screenshot |
| `/chronik/` | „Hanoi Flame – viel Rauch um nichts?“ mit beiden E-Mails im Wortlaut |
| `/muell/` | Müll am Petrikirchhof (Beitrag + 11 Fotos) |
| `/impressum/`, `/datenschutz/` | Rechtstexte (kein Tracking, keine Cookies) |
| `404.html` | Fehlerseite |

Daten für Ämter + Musterbriefe: `src/data/site.ts` (`aemter`, `briefe`, `defaultTo`, `defaultCc`).
Adressen am 29.12.2026 gegen luebeck.de/ebl.de/jan-lindenau.de geprüft (Stand im Seitenfuß vermerkt).
**Wenn Ämter-Adresse oder Brief geändert wird, nur `site.ts` anfassen**; Mailto-Links entstehen daraus.

## Technik & Deploy

- Build: `npm run build` → 9 Seiten, `dist/sitemap.xml`, `dist/robots.txt`, `dist/.htaccess`.
- Deploy: Push auf `main` → GitHub Action → wipe + rsync auf Hostinger
  `domains/holsten-times.de/public_html/`, danach Live-Check (200 auf allen Seiten, 301 auf Alt-URLs).
- `public/.htaccess` hält die 301-Regeln der alten WordPress-URLs: `/mief/` → `/`,
  `/keinmief/` → `/`, `/hanoi-flame-viel-rauch-um-nichts/` → `/chronik/`, `/petition/` → `/beschwerde/`,
  `/muellsituation-oft-erschreckend/` → `/muell/`, `/privacy-policy/` → `/datenschutz/`,
  `/category/blog/` → `/chronik/`, `author/*` und der Rest → `/`. Außerdem www→apex, http→https,
  Trailing Slash.
- Kein Tracking, keine Cookies (Datenschutzseite sagt das zu — GTM/GA nicht nachträglich einbauen,
  ohne den Text zu ändern).
- Flyer `public/flyer-geruch-petrikirchhof.pdf` (Kopie aus `material/`) verlinkt auf `/mief/` →
  leitet jetzt auf `/` weiter.

## Alte WordPress-Seite (Archiv)

- Backups auf Hostinger: `~/backups/holsten-times-de-2026-12-29.tar.gz` (public_html, 241 MB) und
  `~/backups/holsten-times-db-2026-12-29.sql.gz` (377 KB).
- Rohbestand lokal in `original/` (gitignoriert): `api/{posts,pages,media}.json`, `uploads/`.
- **Nicht übernommen** (bewusst, nicht vergessen): Petition (SpeakOut, 1 Unterschrift), Umfrage
  (wp-polls), News-Hub (RSS-Aggregator Lübecker Nachrichten), CSD-Aktion, „Was AfD verspricht“,
  Stadtentwicklungs-Beitrag, Blog-/News-Hub-Startseite, Autor- und Kategorieseiten, Theme Newscard.
- Altes Logomotiv (Holstentor + Schriftzug) nicht neu verwendet; neue Marke ist die Typo
  „Holsten-Times“ + `#KeinMief · Holstenstraße` im Header; Favicon: rotes Quadrat mit K.

## Inhalt

`material/` — Rechtstexte und Druckvorlagen: eRecht24-Impressum und -Datenschutz (PDF, Stand 2025),
Flyer `Übler Geruch Petrikirchhof.pdf`, `qrcode.png`. Die Seiten-Impressum/Datenschutz-Texte sind
gegenüber eRecht24 angepasst (statische Seite, keine Cookies).

## Hinweise

- Workspace: `workspaces/frank-holsten-times/`; `frank-` = Franks privates Projekt.
- Überholte offene Punkte vom 14.11.2026: `/mief/`-404 ist erledigt (Redirect in `.htaccess`),
  WordPress-Ende erledigt.
