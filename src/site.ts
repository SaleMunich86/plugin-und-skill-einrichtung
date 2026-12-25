// Alle Texte, Firmendaten und Bilder der Seite an einem Ort.
// Sie stammen von vsgroup-dienstleistung.de (Stand Dezember 2026);
// Seitentitel und Kurzbeschreibung stehen zusätzlich in index.html.
import aboutImage from './assets/about.webp'
import appImage from './assets/app.webp'
import garten from './assets/garten.webp'
import gebaeude from './assets/gebaeude.webp'
import hausmeister from './assets/hausmeister.webp'
import heroImage from './assets/hero.webp'
import sonder from './assets/sonder.webp'
import umzug from './assets/umzug.webp'
import winter from './assets/winter.webp'

export const site = {
  name: 'VS Group Facility',
  tagline: 'Dienstleistung aus einer Hand',
  claim: 'Gebäudereinigung in Neuss, Düsseldorf & Umgebung',
  legalForm: 'Einzelunternehmen',
  owner: 'Sasa Zivanovic',
  address: ['Bahnhofstraße 2', '41472 Neuss (Holzheim)'],
  phone: { label: '+49 174 33 777 99', href: 'tel:+491743377799' },
  whatsapp: 'https://wa.me/491743377799',
  email: 'info@vsgroup-dienstleistung.de',
  portal: 'https://sauberplus-app.zivanovic-sasa.workers.dev/login',
  teamLogin: 'https://serviceapp-pilot-salem86.pages.dev/',
  // Für die Datenschutzerklärung – Platzhalter, bis feststeht, bei welchem Anbieter die neue Seite liegt
  hoster: 'Name und Sitz Ihres Hosting-Anbieters',
  logRetention: '00 Tagen',
}

export const hero = {
  headline: ['Vielfältig. Kompetent.', 'Zuverlässig.'],
  text: 'Wir sorgen für Werterhalt, Sauberkeit und ein gepflegtes Erscheinungsbild – innen wie außen.',
  image: heroImage,
  alt: 'Mitarbeiter von VS Group Facility zieht eine Glasfront mit dem Abzieher ab',
}

export const statement = {
  label: 'Persönlich. Zuverlässig. Mit Verantwortung.',
  text: 'Sauberkeit ist für uns mehr als eine Dienstleistung – sie ist eine Frage von Vertrauen und Verantwortung.',
}

export const servicesIntro =
  'VS Group Facility ist Ihre Reinigungsfirma aus Neuss für Gebäudereinigung, Büroreinigung, Gartenpflege, Winterdienst und Hausmeisterservice im Raum Neuss, Düsseldorf und Umgebung.'

// Die sechs Leistungsbereiche; ihre Namen laufen auch im Laufband
export const chapters = [
  {
    service: 'Gebäudereinigung',
    label: 'Reinigung & Hygiene',
    text: 'Saubere Räume, gepflegte Flächen und ein überzeugender erster Eindruck.',
    items: [
      'Grundreinigung',
      'Unterhaltsreinigung',
      'Treppenhausreinigung',
      'Büroreinigung',
      'Glas- & Fensterreinigung',
      'Praxisreinigung',
    ],
    image: gebaeude,
    alt: 'Mitarbeiterin von VS Group Facility wischt den Boden in einem Bürogebäude',
  },
  {
    service: 'Gartenpflege',
    label: 'Grünflächen & Außenanlagen',
    text: 'Von gepflegten Rasenflächen bis zur laufenden Außenanlagenbetreuung.',
    items: [
      'Rasenpflege',
      'Heckenschnitt',
      'Baum- & Strauchschnitt',
      'Unkrautentfernung',
      'Pflanzarbeiten',
      'Außenanlagenpflege',
    ],
    image: garten,
    alt: 'Mitarbeiter von VS Group Facility schneidet eine Hecke vor einem Bürogebäude',
  },
  {
    service: 'Winterdienst',
    label: 'Winter & Wetterschutz',
    text: 'Zuverlässige Unterstützung für sichere Wege und nutzbare Flächen im Winter.',
    items: ['Schneeräumung', 'Streudienst', 'Parkplatzflächen', 'Gehwege & Zufahrten', 'Winterbetreuung'],
    image: winter,
    alt: 'Mitarbeiter von VS Group Facility räumt Schnee vor einem Gebäudeeingang',
  },
  {
    service: 'Hausmeisterservice',
    label: 'Service rund ums Gebäude',
    text: 'Praktische Objektbetreuung, Kleinreparaturen und Unterstützung für Verwaltungen.',
    items: [
      'Kleinreparaturen',
      'Technische Betreuung',
      'Kontrolle & Wartung',
      'Objektbetreuung',
      'Immobilienverwaltung',
    ],
    image: hausmeister,
    alt: 'Mitarbeiter von VS Group Facility stellt den Schließer einer Glastür ein',
  },
  {
    service: 'Sonderreinigungen',
    label: 'Spezialreinigung',
    text: 'Besondere Aufgaben brauchen eine passende Reinigungslösung.',
    items: [
      'Bauendreinigung',
      'Teppich- & Polsterreinigung',
      'Fassadenreinigung',
      'Individuelle Spezialreinigung',
    ],
    image: sonder,
    alt: 'Mitarbeiterin von VS Group Facility reinigt eine Glastür von Hand',
  },
  {
    service: 'Umzug & Entrümpelung',
    label: 'Umzug & Freiraum',
    text: 'Platz schaffen, Veränderungen organisieren und Aufgaben zuverlässig begleiten.',
    items: ['Umzugsservice', 'Entrümpelung'],
    image: umzug,
    alt: 'Zwei Mitarbeiter von VS Group Facility tragen einen Sessel durch ein Büro',
  },
]

export const about = {
  title: 'Familiengeführt. Persönlich engagiert.',
  lead: 'VS Group Facility ist ein familiengeführtes Unternehmen aus Neuss mit einem besonderen Schwerpunkt auf professionellen Reinigungsdienstleistungen.',
  text: [
    'Unser Anspruch ist es, Räume und Immobilien zuverlässig zu pflegen und dabei auf die individuellen Wünsche unserer Kundinnen und Kunden einzugehen.',
    'Was uns auszeichnet, sind persönliche Betreuung, klare Absprachen und ein hoher Anspruch an die Qualität unserer Arbeit. Wir möchten nicht nur für Sauberkeit sorgen, sondern langfristige und vertrauensvolle Partnerschaften aufbauen.',
  ],
  image: aboutImage,
  alt: 'Mitarbeiterin von VS Group Facility reinigt den Boden einer Eingangshalle mit einer Reinigungsmaschine',
}

export const promises = {
  title: 'Darauf können Sie zählen.',
  text: 'Ein gepflegtes Objekt beginnt mit einem zuverlässigen Partner. Wir legen Wert auf Qualität, klare Absprachen und persönlichen Service.',
  items: [
    {
      tag: 'Qualität im Blick',
      title: 'Gründlich & professionell',
      text: 'Saubere Ergebnisse durch sorgfältige Planung und fachgerechte Ausführung.',
    },
    {
      tag: 'Individuell betreut',
      title: 'Persönlich & flexibel',
      text: 'Leistungen, die sich nach Ihrem Objekt und Ihren Anforderungen richten.',
    },
    {
      tag: 'Ein Ansprechpartner',
      title: 'Alles aus einer Hand',
      text: 'Von Gebäudereinigung über Gartenpflege bis zum Hausmeisterservice.',
    },
  ],
}

// Zahlen wie auf der bisherigen Seite angegeben – bei neuen Bewertungen hier anpassen
export const rating = {
  score: '5,0 / 5 Sterne',
  note: '4 öffentliche Google-Bewertungen · Stand Oktober 2026',
  href: 'https://www.google.com/maps/search/?api=1&query=VS%20Group%20Facility%20Neuss&query_place_id=ChIJPbZPekwhfAcR3n3k19Fa_OM',
}

export const app = {
  eyebrow: 'Neuheit · Unsere eigene App',
  title: 'Sauber. Und nachweisbar.',
  text: 'Bei uns müssen Sie nicht nachfragen, ob gereinigt wurde. Jede Reinigung wird digital dokumentiert – mit Datum, erledigten Leistungen und Foto.',
  items: [
    'Für Hausverwaltungen: alle Nachweise jederzeit online einsehbar',
    'Für Bewohner: QR-Code im Treppenhaus scannen und sehen, wann zuletzt gereinigt wurde',
    'Bequem und einfach – für Handy und Webbrowser',
  ],
  image: appImage,
  alt: 'Eingang eines gepflegten Bürogebäudes',
}

export const contact = {
  title: ['Wir sind', 'für Sie da.'],
  text: 'Haben Sie Fragen oder wünschen ein unverbindliches Angebot? Unser Team freut sich auf Ihre Anfrage.',
}
