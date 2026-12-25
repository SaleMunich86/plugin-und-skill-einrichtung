import type { Mood } from '../site'

// Lichtstimmung der Glasfassade je Tageszeit: Glasfarbe, Anteil erleuchteter Fenster, Himmelsspiegelung
const moods: Record<Mood, { glass: [string, string]; lit: number; sky: string }> = {
  dawn: {
    glass: ['#1d4468', '#3f7fae'],
    lit: 0.06,
    sky: 'linear-gradient(200deg, rgb(254 215 170 / .5), rgb(186 230 253 / .22) 45%, transparent 75%)',
  },
  noon: {
    glass: ['#2f79b0', '#7cc4ee'],
    lit: 0,
    sky: 'linear-gradient(200deg, rgb(255 255 255 / .55), rgb(186 230 253 / .2) 50%, transparent 80%)',
  },
  dusk: {
    glass: ['#0b1d33', '#1b3d61'],
    lit: 0.16,
    sky: 'linear-gradient(200deg, rgb(246 193 119 / .3), rgb(125 211 252 / .12) 45%, transparent 75%)',
  },
  night: {
    glass: ['#060c17', '#0e1c31'],
    lit: 0.3,
    sky: 'linear-gradient(200deg, rgb(125 211 252 / .12), transparent 60%)',
  },
}

// Fester Pseudo-Zufall: jede Scheibe sieht bei jedem Laden gleich aus
const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

// pane = Mindestbreite und Höhe einer Scheibe in rem; die Spaltenzahl ergibt sich aus der Breite
export function Facade({
  mood,
  pane,
  count,
  className = '',
}: {
  mood: Mood
  pane: [number, number]
  count: number
  className?: string
}) {
  const m = moods[mood]
  return (
    <div aria-hidden="true" className={`overflow-hidden bg-[#04070d] ${className}`}>
      <div
        className="grid h-full w-full content-start"
        style={{
          gridTemplateColumns: `repeat(auto-fill, minmax(${pane[0]}rem, 1fr))`,
          gridAutoRows: `${pane[1]}rem`,
          columnGap: `${pane[0] * 0.03}rem`,
          // breitere Fuge zwischen den Stockwerken
          rowGap: `${pane[1] * 0.065}rem`,
        }}
      >
        {Array.from({ length: count }, (_, i) => {
          const lit = rand(i + 999) < m.lit
          return (
            <span
              key={i}
              style={{
                background: lit
                  ? 'linear-gradient(180deg, #fde3b0, #f6c177)'
                  : `linear-gradient(165deg, ${m.glass[1]}, ${m.glass[0]})`,
                opacity: (lit ? 0.7 : 0.5) + rand(i) * (lit ? 0.3 : 0.5),
                boxShadow: lit ? `0 0 ${pane[0] * 0.4}rem rgb(246 193 119 / .4)` : undefined,
              }}
            />
          )
        })}
      </div>
      <div className="absolute inset-0 mix-blend-screen" style={{ background: m.sky }} />
      <div
        className="sweep absolute inset-y-0 left-0 w-1/2"
        style={{
          background:
            'linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .14) 50%, transparent 70%)',
        }}
      />
    </div>
  )
}
