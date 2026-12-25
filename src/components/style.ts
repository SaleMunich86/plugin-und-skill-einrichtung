// Gemeinsame Bausteine für Bewegung und Aussehen

export const easeOut = [0.16, 1, 0.3, 1] as const

// Kleine Zeile über Überschriften: blaue Versalien wie die Unterzeile im Logo, davor ein Strich im Logo-Verlauf
export const eyebrow =
  'flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-deep uppercase before:h-0.5 before:w-8 before:shrink-0 before:rounded-full before:bg-(image:--brand)'

// Grundform aller Knöpfe; Größe und Farben kommen an der jeweiligen Stelle dazu
export const button =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,border-color,color,scale] duration-200 active:scale-[0.97]'
