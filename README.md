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

- Platzhalter ersetzen: Firmenname, Inhaber, Adresse, Telefon, E-Mail, USt-IdNr.
- Leistungen und Werbeaussagen prüfen – sie sind ein Entwurf.
- Datenschutzerklärung ergänzen (hängt vom Hosting ab).

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `src/components/Opening.tsx` | Eröffnung: Kinobalken, Wisch-Effekt, Titel, Vorhang-Schnitt, Leitsatz |
| `src/components/Chapters.tsx` | Leistungen als vier Szenen eines Tages |
| `src/components/Closing.tsx` | Ablauf, Kontakt, Fußbereich mit Impressum |
| `src/components/Facade.tsx` | Die gezeichnete Glasfassade (kein Foto) |

Schriften und Grafiken liegen im Projekt; die Seite lädt nichts von fremden Servern.

## Claude-Code-Skill: UI UX Pro Max

Der Design-Skill gehört nicht zum Projekt, sondern wird in Claude Code installiert:

```bash
claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill --scope user
```
