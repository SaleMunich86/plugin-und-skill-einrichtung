import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { useRef, useState } from 'react'
import { about, app, contact, site } from '../site'
import { button, eyebrow } from './style'
import { Aurora, CheckList, Logo, Reveal, Rise, SectionHead } from './ui'

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const reduce = useReducedMotion()
  // Das Bild öffnet sich beim Hineinscrollen von einer kleineren Karte zur vollen Breite; das Foto darin zieht langsam mit
  const inset = useTransform(scrollYProgress, [0.05, 0.45], [14, 0])
  const clip = useMotionTemplate`inset(${inset}% round 1.5rem)`
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section id="ueber-uns" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <SectionHead eyebrow="Über uns" title={about.title} />
          <div className="space-y-5 text-lg leading-relaxed text-slate-600 lg:pt-12">
            <Reveal>
              <p className="font-semibold text-ink">{about.lead}</p>
            </Reveal>
            {about.text.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.1 * (i + 1)}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <motion.div
          ref={ref}
          className="relative mt-16 aspect-4/3 overflow-hidden rounded-3xl md:aspect-5/2"
          style={reduce ? undefined : { clipPath: clip }}
        >
          <motion.img
            src={about.image}
            alt={about.alt}
            loading="lazy"
            className="absolute inset-0 size-full scale-[1.18] object-cover object-[60%_50%]"
            style={reduce ? undefined : { y }}
          />
        </motion.div>
      </div>
    </section>
  )
}

export function AppSection() {
  return (
    <section id="app" className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          {/* Foto mit umlaufendem Farbrand in den Logofarben */}
          <div className="ring-brand rounded-3xl p-[3px] shadow-[0_40px_80px_-35px_rgb(36_104_242/0.55)]">
            <img
              src={app.image}
              alt={app.alt}
              loading="lazy"
              width={1000}
              height={750}
              className="relative block h-auto w-full rounded-[calc(1.5rem-3px)]"
            />
          </div>
        </Reveal>
        <div>
          <SectionHead eyebrow={app.eyebrow} title={app.title} text={app.text} />
          <CheckList items={app.items} className="" />
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#kontakt" className={`${button} shine min-h-12 bg-deep px-7 text-white hover:bg-ink`}>
                Jetzt unverbindlich anfragen
              </a>
              <a
                href={site.portal}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} min-h-12 border border-ink/25 bg-white px-7 text-ink hover:border-ink`}
              >
                Kundenportal <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const contactButton = `${button} min-h-13 px-6 sm:px-8 sm:text-lg`

export function Contact() {
  return (
    <section id="kontakt" className="relative overflow-hidden bg-white">
      <Aurora />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1.15fr_1fr]">
        <div className="text-center lg:text-left">
          <Reveal>
            <p className={`${eyebrow} justify-center lg:justify-start`}>Kontaktieren Sie uns</p>
          </Reveal>
          <h2
            aria-label={contact.title.join(' ')}
            className="font-display mt-5 text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.04] text-ink"
          >
            <span className="block">
              <Rise text={contact.title[0]} />
            </span>
            <span className="block">
              <Rise brand delay={0.2} text={contact.title[1]} />
            </span>
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0">{contact.text}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
              <a href={site.phone.href} className={`${contactButton} shine bg-deep text-white hover:bg-ink`}>
                <Phone className="size-5" aria-hidden="true" /> {site.phone.label}
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${contactButton} shine bg-ink text-white hover:bg-deep`}
              >
                <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp
              </a>
              <a
                href={`mailto:${site.email}`}
                className={`${contactButton} border border-ink/25 bg-white text-ink hover:border-ink`}
              >
                <Mail className="size-5 shrink-0" aria-hidden="true" /> {site.email}
              </a>
            </div>
            <p className="mt-8 text-slate-600">
              {site.address.join(', ')} · Einsatzgebiet: Neuss, Düsseldorf und Umgebung
            </p>
          </Reveal>
        </div>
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

const label = 'mt-5 block text-sm font-semibold text-ink first:mt-0'
const field =
  'mt-2 block w-full rounded-xl border border-slate-500 bg-white px-4 py-3 text-base text-ink transition-colors duration-200 hover:border-ink'

function ContactForm() {
  const [opened, setOpened] = useState(false)
  return (
    // Karte mit umlaufendem Farbrand in den Logofarben
    <div className="ring-brand rounded-3xl p-[3px] shadow-[0_40px_80px_-35px_rgb(36_104_242/0.55)]">
      <form
        // shortcut: öffnet das E-Mail-Programm des Besuchers, statt selbst zu senden; direkter Versand braucht einen Server-Endpunkt, sobald das Hosting feststeht
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          window.location.href = mailto(String(data.get('name')), String(data.get('phone')), String(data.get('message')))
          setOpened(true)
        }}
        className="relative rounded-[calc(1.5rem-3px)] bg-white p-6 text-left sm:p-8"
      >
        <label htmlFor="kontakt-name" className={label}>
          Name
        </label>
        <input id="kontakt-name" name="name" required maxLength={80} autoComplete="name" className={field} />
        <label htmlFor="kontakt-telefon" className={label}>
          Telefon <span className="font-normal text-slate-600">(optional)</span>
        </label>
        <input id="kontakt-telefon" name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} />
        <label htmlFor="kontakt-nachricht" className={label}>
          Ihre Nachricht
        </label>
        {/* Manche E-Mail-Programme kürzen sehr lange vorbereitete Nachrichten */}
        <textarea id="kontakt-nachricht" name="message" required maxLength={1200} rows={4} className={field} />
        <button
          type="submit"
          className={`${button} shine mt-7 min-h-13 w-full cursor-pointer bg-deep px-8 text-lg text-white hover:bg-ink`}
        >
          Anfrage senden <Send className="size-5" aria-hidden="true" />
        </button>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Öffnet Ihr E-Mail-Programm mit der fertigen Nachricht. Ihre Angaben nutzen wir nur für Ihre Anfrage – mehr in
          der{' '}
          <a href="#datenschutz" className="font-semibold text-deep underline underline-offset-4 hover:text-ink">
            Datenschutzerklärung
          </a>
          .
        </p>
        <p role="status" className="text-sm leading-relaxed text-ink">
          {opened && (
            <span className="mt-4 block rounded-xl border border-deep/40 bg-deep/5 p-4">
              Ihr E-Mail-Programm sollte sich jetzt öffnen – bitte dort auf „Senden“ tippen. Öffnet sich nichts? Dann
              erreichen Sie uns unter {site.phone.label} oder {site.email}.
            </span>
          )}
        </p>
      </form>
    </div>
  )
}

const year = new Date().getFullYear()
const footerHead = 'text-xs font-bold tracking-[0.2em] text-slate-600 uppercase'
const footerLink = 'flex min-h-11 items-center hover:text-deep'

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <Logo className="h-9 w-auto" />
          <p className="mt-4 text-slate-600">{site.claim}</p>
        </div>
        <div>
          <h2 className={footerHead}>Kontakt</h2>
          <address className="mt-4 leading-relaxed text-slate-700 not-italic">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={site.phone.href} className={`mt-2 ${footerLink}`}>
              {site.phone.label}
            </a>
            <a href={`mailto:${site.email}`} className={footerLink}>
              {site.email}
            </a>
          </address>
        </div>
        <div id="impressum">
          <h2 className={footerHead}>Impressum</h2>
          <p className="mt-4 leading-relaxed text-slate-700">
            Angaben gemäß § 5 DDG
            <br />
            {site.name}
            <br />
            {site.legalForm}, Inhaber: {site.owner}
            <br />
            {site.address.join(', ')}, Deutschland
            <br />
            Telefon: {site.phone.label}
            <br />
            E-Mail: {site.email}
          </p>
        </div>
      </div>
      <p className="flex flex-wrap items-center justify-center gap-x-6 border-t border-ink/10 px-6 py-3 text-sm text-slate-600">
        <span>
          © {year} {site.name}
        </span>
        <a href="#datenschutz" className={footerLink}>
          Datenschutzerklärung
        </a>
        <a href={site.portal} target="_blank" rel="noopener noreferrer" className={footerLink}>
          Kundenportal
        </a>
        <a href={site.teamLogin} target="_blank" rel="noopener noreferrer" className={footerLink}>
          Team-Login
        </a>
      </p>
    </footer>
  )
}
