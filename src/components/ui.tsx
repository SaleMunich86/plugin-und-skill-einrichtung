import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Check } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'
import logo from '../assets/logo.webp'
import { site } from '../site'
import { easeOut, eyebrow } from './style'

// Blendet Inhalte sanft ein, sobald sie ins Bild scrollen
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.9, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  )
}

const word: Variants = {
  hide: { y: '115%' },
  show: { y: 0, transition: { duration: 0.9, ease: easeOut } },
}

// Wörter fahren nacheinander aus einer Maske hoch – beim Hineinscrollen, mit mount schon beim Laden.
// brand färbt sie im Logo-Verlauf, der über alle Wörter durchläuft.
// Für Vorleseprogramme steht der Text als aria-label an der umgebenden Überschrift.
export function Rise({
  text,
  delay = 0,
  mount = false,
  brand = false,
}: {
  text: string
  delay?: number
  mount?: boolean
  brand?: boolean
}) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  return (
    <motion.span
      aria-hidden="true"
      initial={reduce ? false : 'hide'}
      {...(mount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-8% 0px' } })}
      variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          {/* Maske mit etwas Luft, damit Umlaute und Unterlängen nicht abgeschnitten werden */}
          {/* die Luft sitzt am Wort selbst: nur dort wird der Farbverlauf auch in den Unterlängen gemalt */}
          <span className="-my-[0.2em] inline-block overflow-hidden align-bottom">
            <motion.span
              data-rise
              variants={word}
              className={`inline-block py-[0.2em] ${brand ? 'text-brand' : ''}`}
              style={
                brand
                  ? {
                      backgroundSize: `${words.length * 100}% 100%`,
                      backgroundPosition: `${words.length > 1 ? (i / (words.length - 1)) * 100 : 0}% 0`,
                    }
                  : undefined
              }
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </motion.span>
  )
}

export function SectionHead({ eyebrow: label, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <p className={eyebrow}>{label}</p>
      </Reveal>
      <h2
        aria-label={title}
        className="font-display mt-5 text-[clamp(2.1rem,4.8vw,3.75rem)] leading-[1.05] text-ink"
      >
        <Rise text={title} />
      </h2>
      {text && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">{text}</p>
        </Reveal>
      )}
    </div>
  )
}

// Liste mit Häkchen; die Punkte kommen nacheinander herein
export function CheckList({ items, className = 'sm:grid-cols-2' }: { items: string[]; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.ul
      className={`mt-8 grid gap-3 ${className}`}
      initial={reduce ? false : 'hide'}
      whileInView="show"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
    >
      {items.map((item) => (
        <motion.li
          key={item}
          className="flex items-start gap-3 text-slate-700"
          variants={{
            hide: { opacity: 0, x: -18 },
            show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } },
          }}
        >
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-(image:--brand)">
            <Check className="size-3.5 text-ink" strokeWidth={3} aria-hidden="true" />
          </span>
          {item}
        </motion.li>
      ))}
    </motion.ul>
  )
}

// Weiche Farbwolken in den Logofarben hinter einem Abschnitt
export function Aurora() {
  return (
    <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 overflow-hidden">
      <span />
      <span />
      <span />
    </div>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <img src={logo} alt={`${site.name} – ${site.tagline}`} width={960} height={140} className={className} />
  )
}
