import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  image,
}: {
  eyebrow: string
  title: ReactNode
  description: string
  breadcrumb: string
  image?: string
}) {
  return (
    <section className="relative overflow-hidden bg-ink-950 pb-16 pt-32 text-white md:pb-20 md:pt-40">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/95 to-ink-950/70"
            aria-hidden="true"
          />
        </>
      )}
      <div className="bg-grid-dark absolute inset-0 opacity-40 mask-fade-b" aria-hidden="true" />
      <div
        className="absolute -left-20 -top-10 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute right-0 top-20 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <motion.nav
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-1.5 text-sm text-ink-300"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-ink-500" />
          <span className="font-medium text-brand-300">{breadcrumb}</span>
        </motion.nav>

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200"
        >
          {eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-300"
        >
          {description}
        </motion.p>
      </div>
    </section>
  )
}
