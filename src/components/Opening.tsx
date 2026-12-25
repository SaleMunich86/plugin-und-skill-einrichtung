import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import { hero, site, statement } from '../site'
import { button, easeOut, eyebrow } from './style'
import { Aurora, Rise } from './ui'

const STRIPS = 7
// Endwert des Wischers: so weit rechts, dass die schräge Klinge auch auf schmalen Handys ganz aus dem Bild ist
const WIPE_END = 1.5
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
  const words = statement.text.split(' ')
  return (
    <div className="flex h-full flex-col justify-center bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-10">
        <p className={eyebrow}>{statement.label}</p>
        <p className="font-display mt-6 text-[clamp(1.9rem,5vw,4.5rem)] leading-[1.08] text-ink">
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
    </div>
  )
}

// Drehendes Siegel mit der Unterzeile des Logos; der Pfeil zeigt, dass es nach unten weitergeht
function Seal() {
  const id = useId()
  return (
    <div className="relative size-24 rounded-full bg-white shadow-[0_12px_40px_rgb(10_10_10/0.2)] md:size-28">
      <svg viewBox="0 0 120 120" className="turn absolute inset-0">
        <defs>
          <path id={id} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-ink text-[10.5px] font-extrabold uppercase">
          <textPath href={`#${id}`} textLength="270">
            {site.tagline} ·
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto flex size-11 items-center justify-center rounded-full bg-(image:--brand) text-ink">
        <ArrowDown className="size-5" />
      </span>
    </div>
  )
}

function Hero({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  // Leinwand mit dem Foto: liegt zuerst als Karte unter dem Text und fährt beim Scrollen zum vollen Bild hoch
  const text = useRef<HTMLDivElement>(null)
  const top = useMotionValue(560)
  useLayoutEffect(() => {
    const el = text.current
    if (!el) return
    const measure = () => top.set(el.offsetTop + el.offsetHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [top])
  const grow = useTransform(progress, [0.02, 0.22], [0, 1])
  const rise = useTransform(() => top.get() * (1 - grow.get()))
  const side = useTransform(grow, [0, 1], [6, 0])
  const radius = useTransform(grow, [0, 1], [28, 0])
  const screen = useMotionTemplate`inset(0px ${side}vw 0px ${side}vw round ${radius}px ${radius}px 0px 0px)`
  const sealTop = useTransform(top, (t) => t - 56)

  // Kamerafahrt: das Foto fährt beim Scrollen langsam heran
  const zoom = useTransform(progress, [0, 0.5], [1, 1.18])
  const textY = useTransform(progress, [0, 0.14], [0, -120])
  const textOpacity = useTransform(progress, [0, 0.12], [1, 0])

  // Abzieher: wischt den Grauschleier einmal von links nach rechts weg
  const wipe = useMotionValue(still ? WIPE_END : -0.1)
  useEffect(() => {
    if (still) return
    const controls = animate(wipe, WIPE_END, { duration: 1.7, delay: 0.35, ease: [0.65, 0, 0.35, 1] })
    return () => controls.stop()
  }, [still, wipe])
  const hazeClip = useTransform(wipe, (v) => `inset(0 0 0 ${Math.min(100, Math.max(0, v * 100))}%)`)
  const bladeX = useTransform(wipe, (v) => `${v * 100}vw`)

  return (
    <div className="relative h-full overflow-hidden bg-white">
      <Aurora />

      <motion.div
        className="absolute inset-0"
        initial={still ? false : { y: 140, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: 1.3, ease: easeOut }}
      >
        <motion.div className="absolute inset-0 overflow-hidden" style={{ y: rise, clipPath: screen }}>
          <motion.img
            src={hero.image}
            alt={hero.alt}
            className="absolute inset-0 size-full object-cover object-[72%_50%]"
            style={{ scale: zoom }}
          />
          {/* Lichtreflex, der über die Scheibe wandert */}
          <div
            aria-hidden="true"
            className="sweep absolute inset-y-0 left-0 w-1/2"
            style={{
              background: 'linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .3) 50%, transparent 70%)',
            }}
          />
        </motion.div>
      </motion.div>

      <motion.div
        ref={text}
        className="relative z-10 mx-auto max-w-6xl px-6 pt-[clamp(6.5rem,15svh,9.5rem)] pb-14 text-center"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p
          className={`${eyebrow} justify-center max-sm:before:hidden`}
          initial={still ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {site.claim}
        </motion.p>
        <h1
          aria-label={hero.headline.join(' ')}
          className="font-display mt-5 text-[clamp(2rem,min(6.2vw,10svh),5.25rem)] leading-[1.04] text-ink"
        >
          <span className="block">
            <Rise mount delay={1} text={hero.headline[0]} />
          </span>
          <span className="block">
            <Rise mount brand delay={1.25} text={hero.headline[1]} />
          </span>
        </h1>
        <motion.div
          initial={still ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.7, ease: easeOut }}
        >
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-slate-600 md:text-lg">{hero.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#kontakt" className={`${button} shine min-h-12 bg-deep px-7 text-white hover:bg-ink`}>
              Kostenloses Angebot <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#leistungen"
              className={`${button} min-h-12 border border-ink/25 bg-white px-7 text-ink hover:border-ink max-sm:hidden`}
            >
              Leistungen ansehen
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute right-[calc(6vw+1.25rem)] z-10"
        style={{ top: sealTop, opacity: textOpacity }}
      >
        <motion.div
          initial={still ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 2.1, ease: easeOut }}
        >
          <Seal />
        </motion.div>
      </motion.div>

      <motion.div className="haze absolute inset-0 z-20" style={{ clipPath: hazeClip }} />
      {/* Abzieherklinge im Logo-Verlauf; die Neigung deckt die senkrechte Wischkante mit ab */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[max(9vw,9rem)] -translate-x-1/2 bg-(image:--brand)"
        style={{ x: bladeX, skewX: -6 }}
      />
    </div>
  )
}

// Eröffnungssequenz: Wisch, Titel, Foto fährt zum vollen Bild hoch, dann Vorhang-Schnitt zum Leitsatz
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
        <section aria-label="Leitsatz" className="min-h-[70svh]">
          <Statement progress={end} />
        </section>
      </div>
    )
  }

  return (
    <div ref={ref} id="top" className="relative h-[360svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-white">
        <motion.section aria-label="Leitsatz" className="absolute inset-0" style={{ scale: stage }}>
          <Statement progress={scrollYProgress} />
        </motion.section>
        <motion.section aria-label="Einstieg" className="absolute inset-0" style={{ clipPath: clip }}>
          <Hero progress={scrollYProgress} still={false} />
        </motion.section>
      </div>
    </div>
  )
}
