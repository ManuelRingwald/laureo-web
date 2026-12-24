# Bookudos – Website

Website von Bookudos (bis 0.14.0 „Laureo“) unter https://manuelringwald.github.io/laureo-web/ (GitHub Pages, Branch `main`, Ordner `/`).
Keine Cookies, kein Tracking, keine fremden Server. Der sichtbare Name ist seit 23.12.2026 „Bookudos“; technische
Namen bleiben (Repo `laureo-web`, Adresse, `laureo-icon.svg`, Mailadresse).

**Rechte:** Keine offene Lizenz, alle Rechte vorbehalten – siehe [LIZENZ.md](LIZENZ.md).

## Was wo herkommt

Seit 10.12.2026 gibt es keine erzeugten Buch- und Preisseiten mehr (Entscheidung Manuel, `docs/konzepte/website.md` im
App-Repo).

| Datei / Ordner | Herkunft | Zweck |
|---|---|---|
| `data/` | **generiert** vom Workflow „Daten veröffentlichen“ im App-Repo (stündlich, nur bei Änderung) | Datenpaket, aus dem die App neue Daten nachlädt |
| `index.html`, `README.md` | Vorlagen in `web/` im App-Repo, vom selben Workflow kopiert | Startseite mit Kontakt (`index.html#kontakt`), diese Übersicht |
| `impressum.html`, `datenschutz.html`, `style.css`, `laureo-icon.svg`, `LIZENZ.md`, `.nojekyll` | handgeschrieben, hier gepflegt | Angaben nach § 5 DDG, Datenschutzerklärung (Website und App), Gestaltung, Rechtevorbehalt |
| `.github/workflows/pages.yml` | Vorlage `web/workflows/pages.yml` im App-Repo, einmal von Hand angelegt | baut die Website (GitHub Pages, Quelle „GitHub Actions“): `main` plus `data/apple-books.json` |
| Branch `apple-books` | **generiert** vom Lauf `lauf.sh applebooks` auf dem Mac, genau ein Commit, bei jeder Änderung ersetzt | aktuelle Listen von Apple Books (Top 100 Hörbücher und E-Books) für die App, ohne Historie |

`data/`, `index.html` und `README.md` nie hier ändern – der nächste Lauf überschreibt sie. Änderungen an Startseite oder
README im App-Repo unter `web/`.

## Wo eintragen

- App Store Connect: Support-URL `…/index.html#kontakt`, Marketing-URL `…/`, Datenschutz-URL `…/datenschutz.html`.
- Partnerprogramme: Werbefläche `…/`, Impressum `…/impressum.html`.

## Pflege

- Die Datenschutzerklärung muss zur App passen. Ändert sich die App (Nachladen, Partnerlinks, Mitteilungen), beide Texte
  gemeinsam anpassen (`app/Laureo/Resources/legal.json` im App-Repo; dort steht der Name als `{app}`, die App setzt
  „Bookudos“ ein).
- Kommentierte Abschnitte im Impressum aktivieren, sobald sie zutreffen (Steuernummer/ID nach der Gewerbeanmeldung).
