import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Star, Quote, PhoneCall } from 'lucide-react'
import CTASection from '../components/CTASection'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import {
  stats,
  services,
  values,
  process,
  industries,
  testimonials,
  techStacks,
  images,
  company,
} from '../data/content'

const heroBullets = ['Data engineering & analytics', 'AI / ML in production', 'Cloud, DevOps & talent']

const trustLogos = [
  'Healthcare',
  'FinServ',
  'Life Sciences',
  'Retail',
  'Energy',
  'Telecom',
  'Insurance',
]

export default function Home() {
  return (
    <>
      {/* ===================== HERO ===================== */}
      <section className="relative isolate overflow-hidden">
        <img
          src={images.boardroom}
          alt="Senior consultants and clients in a strategy meeting"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/92 to-ink-950/55"
          aria-hidden="true"
        />
        <div className="bg-grid-dark absolute inset-0 opacity-30" aria-hidden="true" />
        <div
          className="absolute -left-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-brand-700/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-x relative pb-28 pt-36 md:pb-40 md:pt-44">
          <div className="max-w-2xl text-white">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-100 backdrop-blur"
            >
              <Star className="h-3.5 w-3.5 fill-brand-300 text-brand-300" />
              Data · AI · Cloud Consulting & Talent
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 text-4xl font-extrabold leading-[1.06] text-white sm:text-5xl md:text-6xl"
            >
              Turn your data into a{' '}
              <span className="text-brand-300">competitive edge</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200"
            >
              Stellar Data Solutions helps U.S. enterprises engineer modern data platforms, ship AI
              and cloud solutions, and hire the experts to run them — combining senior consulting
              with AI-assisted, human-screened talent.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-7 flex flex-wrap gap-x-6 gap-y-2"
            >
              {heroBullets.map((b) => (
                <li key={b} className="inline-flex items-center gap-2 text-sm font-medium text-ink-100">
                  <CheckCircle2 className="h-4.5 w-4.5 text-brand-300" />
                  {b}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Link to="/contact" className="btn-primary">
                Book a free consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`} className="btn border border-white/30 bg-white/5 text-white backdrop-blur hover:bg-white/15">
                <PhoneCall className="h-4 w-4" />
                {company.phone}
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== STATS (overlapping strip) ===================== */}
      <section className="container-x relative z-10 -mt-16 md:-mt-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-100 bg-ink-100 shadow-[var(--shadow-card)] lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="h-full bg-white p-6 text-center md:p-8">
                <div className="font-display text-3xl font-extrabold text-brand-600 md:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-ink-500">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== WELCOME / INTRO ===================== */}
      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-ink-100 shadow-[var(--shadow-card)]">
                <img
                  src={images.collaborate}
                  alt="Stellar consultants collaborating with a client team"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-ink-100 bg-white px-6 py-5 shadow-[var(--shadow-glow)] sm:block">
                <div className="font-display text-3xl font-extrabold text-brand-600">15+ yrs</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-400">
                  Delivering data programs
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <span className="eyebrow">Who we are</span>
              <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                A senior partner for your most important data work
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-500">
                <p>
                  Since {company.founded}, Stellar Data Solutions has helped U.S. enterprises modernize
                  their data, cloud, and AI capabilities — and staff them with the right people. We
                  bring the rigor of a top consultancy with the speed of a specialist team.
                </p>
                <p>
                  From the first architecture diagram to the engineers who keep it running, you work
                  with senior practitioners who leave your team stronger than they found it.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/about" className="btn-primary">
                  About our firm
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/services" className="btn-ghost">
                  Explore our services
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== TRUST MARQUEE ===================== */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-7">
        <div className="container-x">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
            Trusted across regulated, data-intensive industries
          </p>
          <div className="relative mt-5 overflow-hidden mask-fade-x">
            <div className="flex w-max animate-marquee gap-12">
              {[...trustLogos, ...trustLogos].map((logo, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap font-display text-lg font-bold text-ink-300"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section className="container-x py-16 md:py-24">
        <SectionHeading
          eyebrow="What we do"
          title="End-to-end data, AI & cloud capability"
          description="From the first architecture diagram to the engineers who keep it running — one partner across the full lifecycle of your data and technology programs."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.08}>
              <Link to="/services" className="card-hover group block h-full">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)]">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== VALUES / WHY US ===================== */}
      <section className="relative overflow-hidden bg-ink-950 py-20 text-white md:py-28">
        <div className="bg-grid-dark absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-brand-600/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <SectionHeading
            light
            eyebrow="Why Stellar"
            title="Senior expertise, without the overhead"
            description="We pair the rigor of a top consultancy with the speed and flexibility of a specialist team."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:border-brand-400/40 hover:bg-white/[0.07]">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600/90 text-white">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PROCESS ===================== */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading
          eyebrow="How we work"
          title="A clear path from idea to impact"
          description="A proven delivery model that keeps your team in the loop and value flowing early."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-brand-100 bg-brand-50 text-brand-700">
                    <step.icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-ink-100">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== FEATURE BAND ===================== */}
      <section className="relative overflow-hidden bg-brand-700 py-20 text-white md:py-28">
        <img
          src={images.analytics}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/85 to-brand-900/70"
          aria-hidden="true"
        />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-100 backdrop-blur">
                From data to decisions
              </span>
              <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl md:text-[2.6rem] md:leading-[1.1]">
                Insight your leaders can act on with confidence
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-brand-100/90">
                We standardize the numbers, surface them where work happens, and put the models and
                dashboards behind every important decision — so your teams debate the strategy, not
                the data.
              </p>
              <Link to="/services" className="btn-white mt-8">
                See how we deliver
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: '1.4M/s', k: 'Events processed' },
                { v: '99.98%', k: 'Platform uptime' },
                { v: '48 hrs', k: 'To a screened shortlist' },
                { v: '38%', k: 'Faster time-to-decision' },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
                >
                  <div className="font-display text-3xl font-extrabold text-white">{s.v}</div>
                  <div className="mt-1.5 text-sm text-brand-100/80">{s.k}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== INDUSTRIES ===================== */}
      <section className="border-y border-ink-100 bg-ink-50/50 py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Industries"
              title="Depth where it matters"
              description="We bring domain context and compliance know-how to the sectors where data is both an asset and a responsibility."
            />
            <Reveal>
              <Link to="/industries" className="btn-ghost shrink-0">
                All industries
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={(i % 3) * 0.08}>
                <div className="card-hover h-full">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <ind.icon className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold">{ind.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{ind.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== TECH STACK ===================== */}
      <section className="container-x py-20 md:py-24">
        <SectionHeading
          eyebrow="Our toolkit"
          title="Modern stacks, vendor-pragmatic"
          description="We meet you on the platforms you already run — and recommend the right tool for the job, not the one we're selling."
        />
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {techStacks.flatMap((group) =>
            group.items.map((item) => (
              <span
                key={`${group.category}-${item}`}
                className="rounded-full border border-ink-100 bg-white px-4 py-2 text-sm font-medium text-ink-700 shadow-[0_2px_8px_-4px_rgba(16,24,40,0.1)] transition-colors hover:border-brand-200 hover:text-brand-700"
              >
                {item}
              </span>
            )),
          )}
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="border-t border-ink-100 bg-ink-50/50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Client outcomes"
            title="Work that earns repeat business"
            description="A 98% retention rate isn't an accident — it's what happens when delivery is done right."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <figure className="flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-[var(--shadow-card)]">
                  <Quote className="h-8 w-8 text-brand-200" />
                  <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-700">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-ink-100 pt-4">
                    <div className="font-semibold text-ink-900">{t.name}</div>
                    <div className="text-sm text-ink-400">{t.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
