import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { chapters, servicesIntro } from '../site'
import { easeOut, eyebrow } from './style'
import { CheckList, Reveal, Rise, SectionHead } from './ui'

type Chapter = (typeof chapters)[number]

// Szenenbild: Foto des Leistungsbereichs mit Nummer und Namen
function Scene({ chapter, index, lazy }: { chapter: Chapter; index: number; lazy?: boolean }) {
  return (
    <div className="absolute inset-0 bg-ink">
      <img
        src={chapter.image}
        alt={chapter.alt}
        loading={lazy ? 'lazy' : undefined}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(3_8_24/.7),transparent_45%)]" />
      <p className="absolute top-5 left-5 rounded-full bg-white px-4 py-2 text-xs font-bold tracking-[0.18em] text-ink uppercase max-lg:hidden">
        {chapter.service}
      </p>
      <p
        aria-hidden="true"
        className="font-display absolute bottom-2 left-6 text-[4.5rem] leading-none text-white lg:text-[6rem]"
      >
        {String(index + 1).padStart(2, '0')}
      </p>
    </div>
  )
}

export function Chapters() {
  const [active, setActive] = useState(0)
  // Kapiteltexte oberhalb der Bildmitte; gezeigt wird der unterste davon – unabhängig davon, in welcher Reihenfolge der Browser die Wechsel meldet
  const above = useRef(new Set<number>())
  const mark = (i: number, on: boolean) => {
    if (on) above.current.add(i)
    else above.current.delete(i)
    setActive(Math.max(0, ...above.current))
  }
  const reduce = useReducedMotion()
  // Das Szenenfenster dreht sich leicht mit, während die Kapitel vorbeiziehen
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotateY = useTransform(scrollYProgress, [0, 1], [7, -7])
  const rotateX = useTransform(scrollYProgress, [0, 1], [-3, 3])

  // Am großen Bildschirm die Fotos vorab laden, damit der Szenenwechsel nicht auf ein Bild wartet
  useEffect(() => {
    if (!matchMedia('(min-width: 64rem)').matches) return
    for (const chapter of chapters) new Image().src = chapter.image
  }, [])

  return (
    <section id="leistungen" ref={ref} className="relative bg-white">
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:py-36">
        <SectionHead eyebrow="Leistungen" title="Unsere Leistungen auf einen Blick." text={servicesIntro} />

        <div className="mt-16 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          {/* Großes Szenenfenster bleibt stehen, während die Kapitel vorbeiziehen */}
          <div className="hidden lg:block">
            <motion.div
              className="sticky top-[calc(50svh-14rem)] aspect-4/3 overflow-hidden rounded-[2rem] shadow-[0_50px_90px_-35px_rgb(12_47_120/0.55)]"
              style={reduce ? undefined : { rotateY, rotateX, transformPerspective: 1200 }}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  // die alte Szene bleibt liegen, bis die neue darübergewischt ist
                  exit={{ opacity: 0.99 }}
                  transition={{ duration: reduce ? 0 : 0.8, ease: [0.65, 0, 0.35, 1] }}
                >
                  {/* die neue Szene fährt beim Hereinwischen leicht heran */}
                  <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 1.14 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.3, ease: easeOut }}
                  >
                    <Scene chapter={chapters[active]} index={active} />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <div>
            {chapters.map((chapter, i) => (
              <article
                key={chapter.service}
                className="border-t border-ink/10 py-14 first:border-t-0 lg:flex lg:min-h-[70svh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-10"
              >
                <Reveal className="relative mb-9 aspect-4/3 overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgb(12_47_120/0.55)] lg:hidden">
                  <Scene chapter={chapter} index={i} lazy />
                </Reveal>
                {/* Gezeigt wird die Szene des letzten Kapiteltexts oberhalb der Bildmitte – so stimmt sie auch nach einem Sprung oder Neuladen */}
                <motion.div
                  onViewportEnter={() => mark(i, true)}
                  onViewportLeave={() => mark(i, false)}
                  viewport={{ margin: '100000px 0px -50% 0px' }}
                >
                  <Reveal>
                    <p className={eyebrow}>{chapter.label}</p>
                  </Reveal>
                  <h3
                    aria-label={chapter.service}
                    className="font-display mt-4 text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] text-ink"
                  >
                    <Rise text={chapter.service} />
                  </h3>
                  <Reveal delay={0.1}>
                    <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">{chapter.text}</p>
                  </Reveal>
                  <CheckList items={chapter.items} />
                </motion.div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
