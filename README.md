# plugin-und-skill-einrichtung

Internetpräsenz für ein Unternehmen der Gebäudereinigung mit Hausmeisterservice: eine Seite mit Kino-Effekten (Vite, React, TypeScript, Tailwind, [Framer Motion](https://www.npmjs.com/package/framer-motion)).

## Starten

```bash
npm install
npm run dev
```

`npm run build` erzeugt die fertige Seite im Ordner `dist`. Sie läuft ohne Server-Logik und kann bei jedem Webhoster abgelegt werden.

## Inhalte ändern

Alle Texte und Firmendaten stehen in `src/site.ts`. Der Seitentitel steht zusätzlich in `index.html`.

Vor dem Livegang:

- Platzhalter ersetzen: Firmenname, Inhaber, Adresse, Telefon, E-Mail, USt-IdNr., Hosting-Anbieter und Löschfrist der Server-Protokolle.
- Leistungen und Werbeaussagen prüfen – sie sind ein Entwurf.
- Kundenstimmen (`voices` in `src/site.ts`) sind Platzhalter: durch echte, freigegebene Zitate ersetzen oder die Liste leeren – dann verschwindet der Abschnitt.
- Datenschutzerklärung (`src/components/Datenschutz.tsx`) rechtlich prüfen lassen – sie ist ein Entwurf. Sie stimmt nur, solange die Seite keine Cookies setzt, nichts von fremden Servern lädt und Hosting- und E-Mail-Anbieter Verträge zur Auftragsverarbeitung haben; sitzt einer davon außerhalb der EU, muss das ergänzt werden.
- Das Kontaktformular öffnet das E-Mail-Programm des Besuchers mit der fertigen Nachricht. Direkter Versand von der Seite braucht einen Server-Endpunkt beim Hoster; dann auch die Datenschutzerklärung anpassen.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `src/components/Opening.tsx` | Eröffnung: Kinobalken, Wisch-Effekt, Titel, Vorhang-Schnitt, Leitsatz |
| `src/components/Chapters.tsx` | Leistungen als vier Szenen eines Tages |
| `src/components/Voices.tsx` | Kundenstimmen; Aufbau nach [Testimonials Section](https://21st.dev/@shaban/components/testimonials-section) von Efferd (21st.dev) |
| `src/components/Closing.tsx` | Ablauf, Kontakt mit Formular, Fußbereich mit Impressum |
| `src/components/Datenschutz.tsx` | Datenschutzerklärung (öffnet sich über den Link im Fußbereich) |
| `src/components/Facade.tsx` | Die gezeichnete Glasfassade (kein Foto) |

Schriften und Grafiken liegen im Projekt; die Seite lädt nichts von fremden Servern.

## Claude-Code-Skill: UI UX Pro Max

Der Design-Skill gehört nicht zum Projekt, sondern wird in Claude Code installiert:

```bash
claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill --scope user
```
