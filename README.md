# Laureo – Website

Drei schlichte Seiten für Apple und die Partnerprogramme. Keine Cookies, kein Tracking, keine externen Schriften.

| Datei | Zweck | Wo eintragen |
|---|---|---|
| `index.html` | Kurzvorstellung, Kontakt und Hilfe | App Store Connect: Support-URL (`…/index.html#kontakt`), Marketing-URL; Awin: Werbefläche |
| `impressum.html` | Angaben nach § 5 DDG | Partnerprogramme (genialokal prüft das Impressum) |
| `datenschutz.html` | Website und App | App Store Connect: Datenschutz-URL |

## Vor dem Veröffentlichen

1. E-Mail ist eingetragen: `laureo.app@icloud.com` (iCloud-Alias).
2. Texte juristisch prüfen lassen (keine Rechtsberatung).
3. Kommentierte Abschnitte aktivieren, sobald sie zutreffen: Steuernummer/ID nach der Gewerbeanmeldung, Partnerlinks.
4. Die Datenschutzerklärung muss zur App passen. Ändert sich die App (Nachladen, Partnerlinks, Mitteilungen), beide Texte gemeinsam anpassen
   (`app/Laureo/Resources/legal.json` im App-Repo).

## Veröffentlichen mit GitHub Pages

GitHub Pages ist im kostenlosen Konto nur für **öffentliche** Repos verfügbar. Darum ein eigenes Repo, z. B. `laureo-web`:

1. Auf GitHub ein neues, öffentliches Repo `laureo-web` anlegen und diese Dateien hochladen.
2. Settings → Pages → Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
3. Die Seite erscheint unter `https://<benutzername>.github.io/laureo-web/`.
