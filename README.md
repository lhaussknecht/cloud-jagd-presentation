# Vom Revierbuch zur Cloud — Vortrag Hegering Bonn

Reveal.js-Präsentation zur Digitalisierung des Jagdbetriebs am Beispiel der App **Jagdgefährte / MyHunt**. Konzipiert für einen ca. 60-minütigen Fachvortrag.

## Schnellstart

```bash
npm install
npm run dev
```

Browser öffnet automatisch nicht — manuell aufrufen: <http://localhost:5173>

## Bedienung im Vortrag

| Taste | Funktion |
|---|---|
| `→` / `↓` / `Space` | nächste Folie |
| `←` / `↑` | zurück |
| `S` | Speaker-View (Notizen + Vorschau) |
| `F` | Vollbild |
| `O` / `ESC` | Folien-Übersicht |
| `B` | Schwarzbild (Pause / Aufmerksamkeit) |
| `?` | Tastatur-Hilfe |

## Slides anpassen

Alle Folien stehen in `index.html`. Speaker Notes pro Folie im `<aside class="notes">…</aside>`-Block.
Theme-Variablen in `src/styles/theme-jagd.css` (Farbpalette ganz oben unter `:root`).

## Screenshots & Bilder

In der Präsentation sind Bild-Platzhalter eingebaut. Welche Bilder benötigt werden und unter welchen Dateinamen sie abzulegen sind, steht in `assets/screenshots/README.md`.

## PDF-Handout exportieren

Zwei Wege:

### Schnell (Browser-Druck)

1. `npm run dev`
2. <http://localhost:5173/?print-pdf> öffnen
3. Strg/Cmd + P → „Als PDF speichern" → Layout: Querformat, Ränder: keine

### Automatisiert

```bash
npm run pdf
```

Erzeugt `dist/jagdgefaehrte-handout.pdf` via decktape.

## Build (statisches Hosting)

```bash
npm run build
```

Output unter `dist/` — kann auf jedem statischen Webhost (GitHub Pages, Netlify, Vereinsserver) deployed werden.

## Vor dem Vortrag — Checkliste

- [ ] Alle Screenshots aus `assets/screenshots/README.md` abgelegt
- [ ] Datum &amp; Referenten-Name in Folie 1 eingetragen
- [ ] Namen / Termine in Folie 29 (konkrete Schritte) eingetragen
- [ ] Speaker-Notes durchgegangen (Taste `S`)
- [ ] Beamer-Probe: Schriftgröße prüfen, Farben prüfen
- [ ] Powerbank für Live-Demo dabei
- [ ] Smartphone für Live-Demo via Spiegelung verbunden
- [ ] Backup: PDF-Handout auf USB-Stick

## Lizenz / Quellen

Inhalte basieren auf einem internen Recherche-Bericht des Hegerings Bonn. App-Logos / Markennamen (MyHunt, Trapmaster, etc.) gehören den jeweiligen Herstellern.
