import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Mail, Phone, Send } from 'lucide-react'
import { useRef, useState } from 'react'
import { site, steps } from '../site'
import { Facade } from './Facade'
import { Mark, Reveal, SectionHead } from './ui'

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 35%'] })
  const reduce = useReducedMotion()
  return (
    <section id="ablauf" className="light bg-paper text-navy">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-36">
        <SectionHead light eyebrow="Ablauf" title="In vier Schritten zum sauberen Objekt." />
        <ol ref={ref} className="relative mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
          {/* Linie, die sich beim Scrollen von Schritt zu Schritt zieht */}
          <motion.div
            className="absolute top-6 right-0 left-0 hidden h-px origin-left bg-deep md:block"
            style={{ scaleX: reduce ? 1 : scrollYProgress }}
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.12}>
                <span className="font-display relative flex size-12 items-center justify-center rounded-full border border-navy/20 bg-paper text-xl text-deep">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  // Das Schlussbild wächst beim Hineinscrollen vom Rahmen zur vollen Leinwand
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const inset = useTransform(scrollYProgress, [0.25, 1], [12, 0])
  const radius = useTransform(scrollYProgress, [0.25, 1], [40, 0])
  const clipPath = useMotionTemplate`inset(${inset}% ${inset}% round ${radius}px)`
  const zoom = useTransform(scrollYProgress, [0.25, 1], [1.25, 1])
  const reduce = useReducedMotion()

  return (
    <section
      id="kontakt"
      ref={ref}
      className="grain relative flex min-h-svh items-center overflow-hidden bg-ink"
    >
      <motion.div className="absolute inset-0" style={reduce ? undefined : { clipPath }} aria-hidden="true">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: zoom }}>
          <Facade mood="dawn" pane={[7, 11.5]} count={160} className="absolute inset-0" />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(75%_65%_at_50%_55%,rgb(4_7_13/.88),rgb(4_7_13/.42))]" />
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-28 lg:grid-cols-[1.15fr_1fr]">
        <Reveal className="text-center lg:text-left">
          <p className="text-xs font-semibold tracking-[0.24em] text-sky uppercase">Kontakt</p>
          <h2 className="font-display mx-auto mt-5 max-w-4xl text-[clamp(2.6rem,7vw,5.75rem)] leading-none text-white lg:mx-0 lg:text-[clamp(3rem,5vw,4.75rem)]">
            Sprechen wir über <span className="text-sky italic">Ihr Gebäude.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-slate-200 lg:mx-0">
            Ein Anruf oder eine kurze Nachricht genügt. Wir melden uns zeitnah bei Ihnen zurück.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href={site.phone.href}
              className="inline-flex min-h-13 items-center gap-3 rounded-full bg-sky px-8 text-lg font-semibold text-ink transition-colors duration-200 hover:bg-white"
            >
              <Phone className="size-5" aria-hidden="true" /> {site.phone.label}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-13 items-center gap-3 rounded-full border border-white/30 px-8 text-lg font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              <Mail className="size-5" aria-hidden="true" /> {site.email}
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}

// Eingaben gehören kodiert in die Adresse, sonst könnte ein „&“ weitere E-Mail-Kopfzeilen einschleusen
function mailto(name: string, phone: string, message: string) {
  const body = `${message}\n\n${name}${phone ? `\nTelefon: ${phone}` : ''}`.replace(/\r?\n/g, '\r\n')
  return `mailto:${site.email}?subject=${encodeURIComponent(`Anfrage über die Website – ${name}`)}&body=${encodeURIComponent(body)}`
}

if (import.meta.env.DEV) {
  console.assert(mailto('A&cc=x@y.de', '', 'Hallo?\nWelt').split(/[?&]/).length === 3, 'mailto-Kodierung')
}

const label = 'mt-5 block text-sm font-semibold text-slate-200 first:mt-0'
const field =
  'mt-2 block w-full rounded-xl border border-white/40 bg-white/5 px-4 py-3 text-base text-white transition-colors duration-200 hover:border-white/70'

function ContactForm() {
  const [opened, setOpened] = useState(false)
  return (
    <form
      // shortcut: öffnet das E-Mail-Programm des Besuchers, statt selbst zu senden; direkter Versand braucht einen Server-Endpunkt, sobald das Hosting feststeht
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        window.location.href = mailto(String(data.get('name')), String(data.get('phone')), String(data.get('message')))
        setOpened(true)
      }}
      className="rounded-3xl border border-white/15 bg-ink/80 p-6 text-left backdrop-blur-md sm:p-8"
    >
      <label htmlFor="kontakt-name" className={label}>
        Name
      </label>
      <input id="kontakt-name" name="name" required maxLength={80} autoComplete="name" className={field} />
      <label htmlFor="kontakt-telefon" className={label}>
        Telefon <span className="font-normal text-slate-400">(optional)</span>
      </label>
      <input id="kontakt-telefon" name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} />
      <label htmlFor="kontakt-nachricht" className={label}>
        Ihr Anliegen
      </label>
      {/* Manche E-Mail-Programme kürzen sehr lange vorbereitete Nachrichten */}
      <textarea id="kontakt-nachricht" name="message" required maxLength={1200} rows={4} className={field} />
      <button
        type="submit"
        className="mt-7 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-sky px-8 text-lg font-semibold text-ink transition-colors duration-200 hover:bg-white"
      >
        Anfrage senden <Send className="size-5" aria-hidden="true" />
      </button>
      <p className="mt-4 text-sm leading-relaxed text-slate-400">
        Öffnet Ihr E-Mail-Programm mit der fertigen Nachricht. Ihre Angaben nutzen wir nur für Ihre Anfrage – mehr in
        der{' '}
        <a href="#datenschutz" className="text-sky underline underline-offset-4 hover:text-white">
          Datenschutzerklärung
        </a>
        .
      </p>
      <p role="status" className="text-sm leading-relaxed text-slate-200">
        {opened && (
          <span className="mt-4 block rounded-xl border border-sky/40 bg-sky/10 p-4">
            Ihr E-Mail-Programm sollte sich jetzt öffnen – bitte dort auf „Senden“ tippen. Öffnet sich nichts? Dann
            erreichen Sie uns unter {site.phone.label} oder {site.email}.
          </span>
        )}
      </p>
    </form>
  )
}

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-3 text-lg font-bold text-white">
            <Mark className="size-7 text-sky" /> {site.name}
          </p>
          <p className="mt-3 text-slate-400">{site.claim}</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.24em] text-slate-400 uppercase">Kontakt</h2>
          <address className="mt-4 leading-relaxed text-slate-300 not-italic">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={site.phone.href} className="mt-2 flex min-h-11 items-center hover:text-white">
              {site.phone.label}
            </a>
            <a href={`mailto:${site.email}`} className="flex min-h-11 items-center hover:text-white">
              {site.email}
            </a>
          </address>
        </div>
        <div id="impressum">
          <h2 className="text-xs font-semibold tracking-[0.24em] text-slate-400 uppercase">Impressum</h2>
          <p className="mt-4 leading-relaxed text-slate-300">
            Angaben gemäß § 5 DDG
            <br />
            {site.name}
            <br />
            Inhaber: {site.owner}
            <br />
            {site.address.join(', ')}
            <br />
            USt-IdNr.: {site.vatId}
          </p>
        </div>
      </div>
      <p className="flex flex-wrap items-center justify-center gap-x-6 border-t border-white/10 px-6 py-3 text-sm text-slate-400">
        <span>
          © {year} {site.name}
        </span>
        <a href="#datenschutz" className="flex min-h-11 items-center hover:text-white">
          Datenschutzerklärung
        </a>
      </p>
    </footer>
  )
}
