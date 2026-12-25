import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { audiences, hero, site, statement } from '../site'
import { Facade } from './Facade'

const STRIPS = 7
const easeOut = [0.16, 1, 0.3, 1] as const
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (t: number) => t * t * (3 - 2 * t)

// Vorhang-Schnitt: das Eröffnungsbild rollt in senkrechten Bahnen nach oben weg,
// von der Mitte nach außen. p = Scroll-Fortschritt der Sequenz (0..1).
// Ergebnis: sichtbare Höhe der Bahn i in Prozent.
function stripHeight(p: number, i: number) {
  const fromCenter = Math.abs(i - (STRIPS - 1) / 2) / ((STRIPS - 1) / 2)
  return (1 - smooth(clamp((p - 0.2 - fromCenter * 0.12) / 0.22))) * 100
}

function curtain(p: number) {
  const pts = ['0% 0%', '100% 0%']
  for (let i = STRIPS - 1; i >= 0; i--) {
    const h = stripHeight(p, i)
    pts.push(`${((i + 1) / STRIPS) * 100}% ${h}%`, `${(i / STRIPS) * 100}% ${h}%`)
  }
  return `polygon(${pts.join(',')})`
}

// Selbsttest: am Anfang ist jede Bahn ganz zu, vor dem Leitsatz ganz offen
if (import.meta.env.DEV) {
  for (let i = 0; i < STRIPS; i++) {
    console.assert(stripHeight(0, i) === 100 && stripHeight(0.56, i) === 0, 'Vorhang-Schnitt', i)
  }
}

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

// Leitsatz, dessen Wörter sich beim Scrollen nacheinander einfärben
function Statement({ progress }: { progress: MotionValue<number> }) {
  const words = statement.split(' ')
  return (
    <div className="light flex h-full flex-col bg-paper text-navy">
      <div className="mx-auto flex max-w-6xl flex-1 flex-col justify-center px-6 pt-24 pb-10">
        <p className="text-xs font-semibold tracking-[0.24em] text-deep uppercase">Unser Anspruch</p>
        <p className="font-display mt-6 text-[clamp(2.1rem,5.6vw,5rem)] leading-[1.06]">
          {words.map((word, i) => (
            <Word
              key={i}
              progress={progress}
              range={[0.5 + (i / words.length) * 0.36, 0.5 + ((i + 2) / words.length) * 0.36]}
            >
              {word}
            </Word>
          ))}
        </p>
      </div>
      <div className="marquee-wrap overflow-hidden border-t border-navy/10 py-5">
        <p className="sr-only">Wir arbeiten für: {audiences.join(', ')}.</p>
        <div className="marquee flex w-max" aria-hidden="true">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0">
              {audiences.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-8 pr-8 text-sm font-semibold tracking-[0.18em] whitespace-nowrap text-slate-600 uppercase"
                >
                  {a}
                  <span className="size-1.5 rounded-full bg-deep" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}

function Hero({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  // Kamerafahrt: Blick an der Fassade hinauf, beim Scrollen kippt und fährt die Kamera heran
  const tilt = useTransform(progress, [0, 0.45], [16, 0])
  const zoom = useTransform(progress, [0, 0.5], [1, 1.3])
  const textY = useTransform(progress, [0, 0.22], [0, -90])
  const textOpacity = useTransform(progress, [0, 0.18], [1, 0])

  // Abzieher: wischt den Grauschleier einmal von links nach rechts weg
  const wipe = useMotionValue(still ? 1.2 : 0)
  useEffect(() => {
    if (still) return
    const controls = animate(wipe, 1.08, { duration: 2.3, delay: 0.7, ease: [0.65, 0, 0.35, 1] })
    return () => controls.stop()
  }, [still, wipe])
  const hazeClip = useTransform(wipe, (v) => `inset(0 0 0 ${Math.min(100, v * 100)}%)`)
  const bladeX = useTransform(wipe, (v) => `${v * 100 - 7}vw`)

  return (
    <div className="grain relative h-full overflow-hidden bg-ink">
      {/* Abendhimmel */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(90% 60% at 78% 108%, rgb(246 193 119 / .38), transparent 62%), linear-gradient(180deg, #04070f 0%, #0a1a30 52%, #1c3a57 100%)',
        }}
      />
      {/* Glasfassade, leicht von unten gesehen */}
      <motion.div
        className="absolute -inset-x-[22vw] -top-[75svh] bottom-0"
        style={{ rotateX: tilt, scale: zoom, transformPerspective: 1000, originY: 1 }}
      >
        <Facade mood="dusk" pane={[7, 11.5]} count={240} className="absolute inset-0" />
      </motion.div>
      {/* Abdunklung für lesbaren Text */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(4_7_13/.95),rgb(4_7_13/.86)_45%,rgb(4_7_13/.22)_84%),linear-gradient(0deg,rgb(4_7_13/.9),transparent_45%)]" />

      <motion.div className="haze absolute inset-0" style={{ clipPath: hazeClip }} />
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-0 w-[7vw]"
        style={{
          x: bladeX,
          background:
            'linear-gradient(90deg, transparent, rgb(186 230 253 / .1) 80%, rgb(255 255 255 / .9) 99.4%, transparent)',
        }}
      />

      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-[14svh]"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p
          className="text-xs font-semibold tracking-[0.24em] text-sky uppercase"
          initial={still ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          {site.claim}
        </motion.p>
        <h1 className="font-display mt-5 text-[clamp(2.2rem,8.4vw,7.25rem)] leading-[0.96] text-white">
          {hero.headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.14em]">
              <motion.span
                className={`block ${i === 1 ? 'text-sky italic' : ''}`}
                initial={still ? false : { y: '115%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 1.6 + i * 0.2, ease: easeOut }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          initial={still ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2, ease: easeOut }}
        >
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">{hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#kontakt"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sky px-7 font-semibold text-ink transition-colors duration-200 hover:bg-white"
            >
              Angebot anfragen <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#leistungen"
              className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-7 font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              Leistungen ansehen
            </a>
          </div>
        </motion.div>
      </motion.div>

      {!still && (
        <>
          <motion.div
            className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
            style={{ opacity: textOpacity }}
            aria-hidden="true"
          >
            <motion.span
              className="flex items-center gap-2 text-xs tracking-[0.2em] text-slate-300 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 1 }}
            >
              Scrollen <ArrowDown className="size-3.5" />
            </motion.span>
          </motion.div>
          {/* Kinobalken, die sich zum Start öffnen */}
          {['top-0 origin-top', 'bottom-0 origin-bottom'].map((side) => (
            <motion.div
              key={side}
              className={`absolute inset-x-0 z-20 h-1/2 bg-black ${side}`}
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{ duration: 1.3, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
            />
          ))}
        </>
      )}
    </div>
  )
}

// Eröffnungssequenz: Kinobalken, Wisch, Titel, dann Vorhang-Schnitt zum Leitsatz
export function Opening() {
  const reduce = !!useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const clip = useTransform(scrollYProgress, curtain)
  const stage = useTransform(scrollYProgress, [0.2, 0.56], [1.08, 1])
  const start = useMotionValue(0)
  const end = useMotionValue(1)

  // Ohne Bewegung: beide Bilder einfach untereinander, alles sofort lesbar
  if (reduce) {
    return (
      <div id="top">
        <section aria-label="Einstieg" className="h-svh min-h-[40rem]">
          <Hero progress={start} still />
        </section>
        <section aria-label="Unser Anspruch" className="min-h-[70svh]">
          <Statement progress={end} />
        </section>
      </div>
    )
  }

  return (
    <div ref={ref} id="top" className="relative h-[360svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-paper">
        <motion.section aria-label="Unser Anspruch" className="absolute inset-0" style={{ scale: stage }}>
          <Statement progress={scrollYProgress} />
        </motion.section>
        <motion.section aria-label="Einstieg" className="absolute inset-0" style={{ clipPath: clip }}>
          <Hero progress={scrollYProgress} still={false} />
        </motion.section>
      </div>
    </div>
  )
}
