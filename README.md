# plugin-und-skill-einrichtung

Internetpräsenz von VS Group Facility (Gebäudereinigung, Gartenpflege, Winterdienst, Hausmeisterservice): eine Seite mit Kino-Effekten in den Farben des Logos auf weißem Grund (Vite, React, TypeScript, Tailwind, [Framer Motion](https://www.npmjs.com/package/framer-motion)).

## Starten

```bash
npm install
npm run dev
```

`npm run build` erzeugt die fertige Seite im Ordner `dist`. Sie läuft ohne Server-Logik und kann bei jedem Webhoster abgelegt werden.

## Inhalte ändern

Alle Texte, Firmendaten und Bildzuordnungen stehen in `src/site.ts`; die Fotos liegen in `src/assets`. Seitentitel und Kurzbeschreibung stehen zusätzlich in `index.html`. Texte, Kontaktdaten und Fotos stammen von vsgroup-dienstleistung.de (Stand Dezember 2026).

Vor dem Livegang:

- Platzhalter in `src/site.ts` ersetzen: Hosting-Anbieter und Löschfrist der Server-Protokolle (für die Datenschutzerklärung).
- Impressum prüfen: Es übernimmt die Angaben der bisherigen Seite; eine USt-IdNr. ist dort nicht genannt.
- Datenschutzerklärung (`src/components/Datenschutz.tsx`) rechtlich prüfen lassen – sie ist ein Entwurf. Sie stimmt nur, solange die Seite keine Cookies setzt, nichts von fremden Servern lädt und Hosting- und E-Mail-Anbieter Verträge zur Auftragsverarbeitung haben; sitzt einer davon außerhalb der EU, muss das ergänzt werden.
- Das Kontaktformular öffnet das E-Mail-Programm des Besuchers mit der fertigen Nachricht. Direkter Versand von der Seite braucht einen Server-Endpunkt beim Hoster; dann auch die Datenschutzerklärung anpassen.
- Google-Bewertung (`rating` in `src/site.ts`) aktuell halten.
- Nicht übernommen von der bisherigen Seite: die Unterseiten der einzelnen Leistungen, Karriere und Flyer.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `src/components/Opening.tsx` | Eröffnung: Wisch-Effekt, Titel, Foto fährt zum vollen Bild hoch, Vorhang-Schnitt, Leitsatz |
| `src/components/Marquee.tsx` | Laufband der Leistungsbereiche, wird beim Scrollen schneller; nach [Scroll Velocity Text](https://21st.dev/@cnippet-dev/components/scroll-velocity-text) von Cnippet (21st.dev) |
| `src/components/Chapters.tsx` | Die sechs Leistungsbereiche mit Fotos, die beim Scrollen wechseln |
| `src/components/Promises.tsx` | Unser Anspruch und Google-Bewertung; Karten nach [Testimonials Section](https://21st.dev/@shaban/components/testimonials-section) von Efferd (21st.dev) |
| `src/components/Closing.tsx` | Über uns, App, Kontakt mit Formular, Fußbereich mit Impressum |
| `src/components/Datenschutz.tsx` | Datenschutzerklärung (öffnet sich über den Link im Fußbereich) |
| `src/components/ui.tsx`, `style.ts` | Gemeinsame Bausteine: Einblenden, Überschriften, Häkchenliste, Logo, Knöpfe |

Schriften und Bilder liegen im Projekt; die Seite lädt nichts von fremden Servern.

## Claude-Code-Skill: UI UX Pro Max

Der Design-Skill gehört nicht zum Projekt, sondern wird in Claude Code installiert:

```bash
claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill --scope user
```
