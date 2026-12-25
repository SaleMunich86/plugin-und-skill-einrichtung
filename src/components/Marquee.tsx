import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { chapters } from '../site'

const areas = chapters.map((chapter) => chapter.service)

// Laufband nach „Scroll Velocity Text“ von Cnippet
// (https://21st.dev/@cnippet-dev/components/scroll-velocity-text): zwei gegenläufige Zeilen,
// die schneller werden, je schneller man scrollt. Hier mit den Schriften und Farben dieser Seite.

// Hält v im Bereich min..max, auch bei negativen Werten
const wrap = (min: number, max: number, v: number) => {
  const size = max - min
  return ((((v - min) % size) + size) % size) + min
}

if (import.meta.env.DEV) {
  console.assert(wrap(0, 100, 250) === 50 && wrap(0, 100, -30) === 70, 'Laufband-Umbruch')
}

function Row({
  direction,
  factor,
  outlined,
}: {
  direction: 1 | -1
  factor: MotionValue<number>
  outlined: boolean
}) {
  const container = useRef<HTMLDivElement>(null)
  const block = useRef<HTMLUListElement>(null)
  const [copies, setCopies] = useState(3)
  const offset = useMotionValue(0)
  const unit = useMotionValue(0)
  const heading = useRef<number>(direction)
  const visible = useRef(true)

  useEffect(() => {
    const c = container.current
    const b = block.current
    if (!c || !b) return
    // so viele Kopien, dass die Zeile den Bildschirm immer füllt
    const measure = () => {
      unit.set(b.scrollWidth)
      setCopies(b.scrollWidth > 0 ? Math.max(3, Math.ceil(c.offsetWidth / b.scrollWidth) + 2) : 3)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(c)
    ro.observe(b)
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting
    })
    io.observe(c)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [unit])

  const x = useTransform(() => `${-wrap(0, unit.get() || 1, offset.get())}px`)

  useAnimationFrame((_, delta) => {
    // außerhalb des Bildes und im Hintergrund-Tab steht das Band still
    if (!visible.current || document.hidden) return
    const f = factor.get()
    // beim Zurückscrollen kehrt das Band um
    if (Math.abs(f) > 0.1) heading.current = direction * (f >= 0 ? 1 : -1)
    // Grundtempo: 4 % der Zeilenbreite pro Sekunde, beim Scrollen bis zum Sechsfachen
    offset.set(offset.get() + heading.current * unit.get() * 0.04 * (1 + Math.abs(f)) * (delta / 1000))
  })

  return (
    <div ref={container} className="overflow-hidden whitespace-nowrap">
      <motion.div className="inline-flex will-change-transform select-none" style={{ x }}>
        {Array.from({ length: copies }, (_, copy) => (
          <ul key={copy} ref={copy === 0 ? block : null} className="inline-flex shrink-0 items-center">
            {areas.map((a) => (
              <li
                key={a}
                className={`font-display flex items-center text-[clamp(2.75rem,8vw,6.5rem)] leading-[1.15] uppercase ${
                  outlined ? 'text-white [paint-order:stroke_fill] [-webkit-text-stroke:3px_var(--color-ink)]' : 'text-ink'
                }`}
              >
                {a}
                <span className="mx-[0.45em] size-[0.22em] rounded-full bg-(image:--brand)" />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  )
}

export function Marquee() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  // Scrolltempo als Faktor von -5 bis 5 (1000 px pro Sekunde entsprechen 5)
  const factor = useTransform(smooth, (v) => Math.sign(v) * Math.min(5, Math.abs(v) / 200))
  // schnelles Scrollen neigt die Zeilen leicht in Fahrtrichtung
  const skewX = useTransform(factor, [-5, 5], [5, -5])

  return (
    <section aria-label="Unsere Leistungsbereiche" className="overflow-hidden bg-white py-14 md:py-20">
      <p className="sr-only">Unsere Leistungsbereiche: {areas.join(', ')}.</p>
      {reduce ? (
        <ul
          aria-hidden="true"
          className="font-display mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-2 px-6 text-3xl text-ink uppercase"
        >
          {areas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      ) : (
        <motion.div aria-hidden="true" className="space-y-2" style={{ skewX }}>
          <Row direction={1} factor={factor} outlined={false} />
          <Row direction={-1} factor={factor} outlined />
        </motion.div>
      )}
    </section>
  )
}
