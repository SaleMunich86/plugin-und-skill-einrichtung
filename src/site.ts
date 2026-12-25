// Alle Texte und Firmendaten der Seite an einem Ort.
// Die Firmendaten sind Platzhalter und müssen vor dem Livegang ersetzt werden
// (der Seitentitel steht zusätzlich in index.html).

export const site = {
  name: 'Ihr Firmenname',
  claim: 'Gebäudereinigung & Hausmeisterservice',
  owner: 'Vorname Nachname',
  address: ['Musterstraße 1', '00000 Musterstadt'],
  phone: { label: '0000 000 00 00', href: 'tel:+490000000000' },
  email: 'info@ihre-domain.de',
  vatId: 'DE000000000',
  // Für die Datenschutzerklärung – beim Hosting-Anbieter erfragen
  hoster: 'Name und Sitz Ihres Hosting-Anbieters',
  logRetention: '00 Tagen',
}

export const hero = {
  headline: ['Der Grauschleier geht.', 'Der Glanz bleibt.'],
  text: 'Wir reinigen, pflegen und betreuen Ihr Gebäude – gründlich, zuverlässig und mit einem festen Ansprechpartner.',
}

export const statement =
  'Saubere Räume sind kein Zufall. Sie entstehen durch klare Abläufe, geschulte Hände und den Blick fürs Detail.'

export const audiences = [
  'Büros',
  'Arztpraxen',
  'Kanzleien',
  'Wohnanlagen',
  'Hausverwaltungen',
  'Gewerbeobjekte',
  'Ladenlokale',
  'Kitas und Schulen',
]

export type Mood = 'dawn' | 'noon' | 'dusk' | 'night'

export const chapters: {
  time: string
  mood: Mood
  service: string
  title: string
  text: string
  items: string[]
}[] = [
  {
    time: '06:00',
    mood: 'dawn',
    service: 'Unterhaltsreinigung',
    title: 'Bevor Ihr Tag beginnt',
    text: 'Wenn Ihre Mitarbeitenden ankommen, ist alles schon erledigt: saubere Böden, frische Sanitärräume, geleerte Papierkörbe. Regelmäßig und nach festem Plan.',
    items: [
      'Büro- und Praxisreinigung',
      'Treppenhausreinigung',
      'Sanitär- und Küchenbereiche',
      'Grund- und Sonderreinigung',
    ],
  },
  {
    time: '11:30',
    mood: 'noon',
    service: 'Glas- und Fassadenreinigung',
    title: 'Klare Sicht bei Tageslicht',
    text: 'Streifenfreie Fenster, Glasfronten und Rahmen – innen wie außen. Auf Wunsch im festen Turnus, damit der erste Eindruck dauerhaft stimmt.',
    items: [
      'Fenster und Rahmen',
      'Schaufenster und Glasfronten',
      'Wintergärten und Glasdächer',
      'Fassadenreinigung',
    ],
  },
  {
    time: '17:00',
    mood: 'dusk',
    service: 'Hausmeisterservice',
    title: 'Alles im Blick, alles in Schuss',
    text: 'Wir kümmern uns um Ihr Objekt, als wäre es unser eigenes: Kontrollgänge, kleine Reparaturen und ein Ansprechpartner, der Ihr Gebäude kennt.',
    items: [
      'Objektkontrolle und Rundgänge',
      'Kleinreparaturen und Leuchtmitteltausch',
      'Mülltonnen- und Entsorgungsservice',
      'Koordination von Handwerkern',
    ],
  },
  {
    time: '04:30',
    mood: 'night',
    service: 'Außenanlagen & Winterdienst',
    title: 'Während andere noch schlafen',
    text: 'Geräumte Wege im Winter, gepflegte Grünflächen im Sommer. Wir sorgen dafür, dass Ihr Grundstück sicher und einladend bleibt.',
    items: [
      'Winterdienst: Räumen und Streuen',
      'Grünpflege und Heckenschnitt',
      'Kehrdienst und Laubbeseitigung',
      'Pflege von Wegen und Parkflächen',
    ],
  },
]

export const steps = [
  { title: 'Anfrage', text: 'Sie rufen an oder schreiben uns. Wir klären kurz, worum es geht.' },
  {
    title: 'Besichtigung',
    text: 'Wir sehen uns Ihr Objekt vor Ort an und besprechen Ihre Wünsche.',
  },
  {
    title: 'Angebot',
    text: 'Sie erhalten ein klares, schriftliches Angebot ohne versteckte Kosten.',
  },
  {
    title: 'Start',
    text: 'Wir legen zum vereinbarten Termin los. Ihr Ansprechpartner bleibt derselbe.',
  },
]
