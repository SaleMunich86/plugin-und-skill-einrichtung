import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const easeOut = [0.16, 1, 0.3, 1] as const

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

export function SectionHead({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string
  title: string
  text?: string
  light?: boolean
}) {
  return (
    <Reveal className="max-w-3xl">
      <p
        className={`text-xs font-semibold tracking-[0.24em] uppercase ${light ? 'text-deep' : 'text-sky'}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display mt-5 text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.02] ${light ? 'text-navy' : 'text-white'}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-6 max-w-xl text-lg leading-relaxed ${light ? 'text-slate-600' : 'text-slate-300'}`}>
          {text}
        </p>
      )}
    </Reveal>
  )
}

// Bildmarke: ein Fenster mit Glanzstrich
export function Mark({ className = 'size-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="5" y="5" width="22" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M11 21 21 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
