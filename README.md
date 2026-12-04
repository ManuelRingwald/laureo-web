# Laureo – Website

Website von Laureo unter https://manuelringwald.github.io/laureo-web/ (GitHub Pages, Branch `main`, Ordner `/`).
Keine Cookies, kein Tracking, keine fremden Server; Schriften liegen unter `assets/fonts/`.

**Rechte:** Keine offene Lizenz, alle Rechte vorbehalten – siehe [LIZENZ.md](LIZENZ.md).

## Was wo herkommt

| Datei / Ordner | Herkunft | Zweck |
|---|---|---|
| `index.html`, `preise/`, `bestenlisten/`, `genres/`, `buch/`, `suche/`, `assets/`, `search.json`, `sitemap.xml` | **generiert** vom Workflow „Daten veröffentlichen“ im App-Repo (`python -m laureo_pipeline site`) | Startseite mit Kontakt (`index.html#kontakt`), Seiten aus unseren Daten |
| `data/` | **generiert** vom selben Workflow | Datenpaket, aus dem die App neue Daten nachlädt |
| `impressum.html`, `datenschutz.html`, `style.css`, `laureo-icon.svg` | handgeschrieben | Angaben nach § 5 DDG, Datenschutzerklärung (Website und App) |
| `LIZENZ.md`, `README.md` | handgeschrieben | Rechtevorbehalt, diese Übersicht |

Generierte Dateien nie von Hand ändern – der nächste Lauf überschreibt sie. Texte und Aufbau der Seiten stehen im
App-Repo unter `pipeline/laureo_pipeline/web/`.

## Wo eintragen

- App Store Connect: Support-URL `…/index.html#kontakt`, Marketing-URL `…/`, Datenschutz-URL `…/datenschutz.html`.
- Partnerprogramme: Werbefläche `…/`, Impressum `…/impressum.html`.

## Pflege

- Die Datenschutzerklärung muss zur App passen. Ändert sich die App (Nachladen, Partnerlinks, Mitteilungen), beide Texte
  gemeinsam anpassen (`app/Laureo/Resources/legal.json` im App-Repo).
- Kommentierte Abschnitte im Impressum aktivieren, sobald sie zutreffen (Steuernummer/ID nach der Gewerbeanmeldung).
