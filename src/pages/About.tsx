import { Target, Eye, Heart, Award } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CTASection from '../components/CTASection'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { stats, values, company, images } from '../data/content'

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    body: 'To help organizations make confident, data-driven decisions — by building dependable platforms and connecting them with the talent to run them.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    body: 'A world where every enterprise, regardless of size, can harness data, AI and cloud with the speed and rigor of the most advanced technology companies.',
  },
  {
    icon: Heart,
    title: 'Our Promise',
    body: 'No black boxes and no hand-offs to junior staff. You work with senior practitioners who leave your team stronger than they found it.',
  },
]

const milestones = [
  { year: '2009', text: 'Founded as a boutique data and BI consultancy serving the Carolinas.' },
  { year: '2014', text: 'Expanded into cloud migration and managed delivery for regulated industries.' },
  { year: '2019', text: 'Launched our AI/ML practice and AI-assisted talent platform.' },
  { year: 'Today', text: '500+ specialists placed and platforms running for clients nationwide.' },
]

export default function About() {
  return (
    <>
      <PageHeader
        breadcrumb="About"
        image={images.boardroom}
        eyebrow="Who we are"
        title={
          <>
            A senior team obsessed with <span className="text-brand-400">outcomes</span>
          </>
        }
        description="Stellar Data Solutions was founded on a simple belief: great data work should be measured by the decisions it enables, not the hours it bills."
      />

      {/* Story */}
      <section className="container-x py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <span className="eyebrow">Our story</span>
              <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                From a boutique consultancy to a full-lifecycle partner
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-500">
                <p>
                  We started in {company.founded} helping companies make sense of their reporting.
                  As our clients' ambitions grew — into cloud, then machine learning, then
                  enterprise-scale platforms — so did we.
                </p>
                <p>
                  Today we operate as one partner across the entire journey: strategy and
                  architecture, hands-on engineering, and the vetted specialists to sustain it. What
                  hasn't changed is our standard — senior people, transparent delivery, and an
                  allergy to over-promising.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5">
              <div className="overflow-hidden rounded-3xl border border-ink-100 shadow-[var(--shadow-card)]">
                <img
                  src={images.handshake}
                  alt="A Stellar consultant shaking hands with a client at the table"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-ink-100 bg-gradient-to-br from-ink-50/70 to-white p-6 shadow-[var(--shadow-card)]"
                  >
                    <div className="font-display text-3xl font-extrabold text-brand-600">
                      {s.value}
                    </div>
                    <div className="mt-1.5 text-sm text-ink-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision / Promise */}
      <section className="border-y border-ink-100 bg-ink-50/50 py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-ink-100 bg-white p-8 shadow-[var(--shadow-card)]">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading eyebrow="Our journey" title="Fifteen years, one standard" />
        <div className="mx-auto mt-16 max-w-3xl">
          <div className="relative border-l-2 border-ink-100 pl-8">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.08}>
                <div className="relative pb-10 last:pb-0">
                  <span className="absolute -left-[2.6rem] grid h-7 w-7 place-items-center rounded-full border-2 border-brand-200 bg-white">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
                  </span>
                  <div className="font-display text-xl font-bold text-brand-600">{m.year}</div>
                  <p className="mt-1.5 text-ink-600">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-ink-100 bg-ink-50/50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we value"
            title="The principles behind every engagement"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-ink-100 bg-white p-7 shadow-[var(--shadow-card)]">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-14 flex items-center justify-center gap-3 text-sm text-ink-400">
              <Award className="h-5 w-5 text-brand-500" />
              Certified partners across major cloud and data platforms
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  )
}
