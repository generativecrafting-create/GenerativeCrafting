# Generative Crafting — Website

Statische, deutschsprachige B2B-Website für **Generative Crafting**
(Architektur-, Produkt- und Präsentationsmodelle). Reines HTML/CSS/JS,
ausgeliefert direkt über GitHub Pages — kein Server, kein Framework im
Browser. Ein kleines Node-Build-Skript setzt nur Header/Footer/Nav aus
gemeinsamen Bausteinen zusammen; das Ergebnis bleibt statisches HTML.

## Struktur

```
src/partials/          Gemeinsame Bausteine: head-common, header, footer, scripts
src/pages/              Seiten-Quellen (vollständiges HTML je Seite, mit <!-- INCLUDE:name --> Markern)
scripts/build.js        Build-Skript: löst INCLUDE-Marker auf, schreibt die fertigen Seiten an die Wurzel

index.html              GEBAUT aus src/pages/index.html — nicht direkt editieren
leistungen/             GEBAUT aus src/pages/leistungen/*.html
projekte/                GEBAUT aus src/pages/projekte/*.html
ueber-uns/               GEBAUT aus src/pages/ueber-uns/index.html
kontakt/                 GEBAUT aus src/pages/kontakt/index.html
impressum/               GEBAUT aus src/pages/impressum/index.html
impressum.html           Redirect-Seite (alte URL) → /impressum/

css/style.css            Styles (helles Anthrazit/Weiß/Grau-Theme, Dark Mode als Toggle)
js/main.js                Theme-Toggle, mobiles Menü, aktive Nav-Markierung, Formular-Logik
assets/img/               Bilder, Logo, Favicon
```

## Wichtig: Seiten immer über das Build-Skript ändern

**Nie** die gebauten Dateien (`index.html`, `leistungen/.../index.html` usw.)
direkt editieren — jeder Build überschreibt sie wieder. Stattdessen die
passende Datei unter `src/pages/` ändern und danach bauen:

```bash
node scripts/build.js
```

Das Skript liest jede Datei aus `src/pages/`, löst `<!-- INCLUDE:name -->`
gegen die passende Datei aus `src/partials/` auf und schreibt das Ergebnis
an die in `scripts/build.js` (`PAGE_MAP`) hinterlegte Zielposition. Eine
neue Seite hinzufügen: Quelldatei unter `src/pages/` anlegen, Eintrag in
`PAGE_MAP` ergänzen, bauen, in `sitemap.xml` eintragen.

## Lokal testen

```bash
node scripts/build.js
python3 -m http.server 8000
```

Dann `http://localhost:8000` im Browser öffnen.

## Formular

Das Kontaktformular (`/kontakt/`) läuft über
[Formspree](https://formspree.io) (`action="https://formspree.io/f/mvkozeee"`).
Bekanntes offenes Thema: Formspree hat in der Vergangenheit Anfragen mit
HTTP 200 bestätigt, ohne sie zuzustellen oder im Dashboard zu loggen
(Ursache nicht abschließend geklärt). Geplanter Fix: zusätzliche oder
ersetzende Zustellung über EmailJS, sobald ein EmailJS-Konto eingerichtet
ist (Service-ID, Template-ID, Public Key erforderlich).

## Rechtlicher Rahmen

Der Gewerbewortlaut (siehe `/impressum/`) beschränkt das Leistungsangebot
auf Anschauungs- und Präsentationsmodelle — **keine** funktionalen oder
sicherheitsrelevanten Bauteile. Alle Texte auf der Website müssen sich an
diesen Rahmen halten (siehe den Hinweistext im Kontaktformular). Vor einer
Gewerbeerweiterung liegt der Stand vor dieser Einschränkung auf dem Branch
`backup/vor-gewerbewortlaut-anpassung`, der Stand vor der Mehrseiten-
Umstellung auf `backup/vor-relaunch-mehrseitig`.

## Bildmaterial

Aktuell existiert nur ein echtes Referenzprojekt mit Fotos
(`assets/img/portfolio-wandlogo.jpg`, Logo-Wandschild). Die Kacheln für
„Architekturmodelle“ und „Produkt- & Designmodelle“ zeigen bewusst
gekennzeichnete Platzhalter („Beispieldarstellung“) statt erfundener
Projekte. Sobald echte oder als Beispiel gekennzeichnete KI-generierte
Fotos vorliegen, diese unter `assets/img/` ablegen und die jeweilige
`.tile-thumb`-Markup in `src/pages/` austauschen (Badge ggf. anpassen oder
entfernen, falls es sich um ein echtes Projekt handelt).

## Deployment auf GitHub Pages

1. Nach jeder Änderung an `src/`: `node scripts/build.js` ausführen und die
   **gebauten** Dateien mitcommitten (GitHub Pages baut nichts selbst).
2. Push auf den konfigurierten Branch.
3. Custom Domain (`generative-crafting.at`) ist über `CNAME` eingerichtet;
   `.nojekyll` verhindert Jekyll-Preprocessing.

## Hell/Dunkel-Modus

Primäres Theme ist hell (Anthrazit/Weiß/Grau). Der Mond/Sonne-Button
schaltet auf ein dunkles Alternativ-Theme um; die Wahl wird in
`localStorage` gespeichert. Alle Farben sind CSS-Variablen in
`css/style.css` (`:root` = hell, `:root[data-theme="dark"]` = dunkel).
Neue Komponenten immer `var(--bg)`, `var(--text)`, `var(--accent-2)` usw.
verwenden, nie feste Farbwerte.
