import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CTASection from '../components/CTASection'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { services, process, images } from '../data/content'

export default function Services() {
  return (
    <>
      <PageHeader
        breadcrumb="Services"
        image={images.analytics}
        eyebrow="Capabilities"
        title={
          <>
            Consulting and talent across the{' '}
            <span className="text-brand-400">data lifecycle</span>
          </>
        }
        description="Whether you need a platform built, a model shipped, or specialists embedded in your team, our services flex to meet you where you are — and scale as you grow."
      />

      {/* Quick service nav */}
      <section className="border-b border-ink-100 bg-white">
        <div className="container-x flex flex-wrap gap-2 py-5">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-ink-100 bg-ink-50/60 px-4 py-2 text-sm font-medium text-ink-600 transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
            >
              {s.title}
            </a>
          ))}
        </div>
      </section>

      {/* Detailed services */}
      <div className="container-x py-16 md:py-24">
        <div className="flex flex-col gap-16 md:gap-24">
          {services.map((s, i) => (
            <Reveal key={s.id}>
              <section
                id={s.id}
                className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_10px_28px_-10px_rgba(37,99,235,0.7)]">
                    <s.icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 text-2xl font-bold sm:text-3xl">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-500">{s.description}</p>
                  <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
                  >
                    Discuss a {s.title.toLowerCase()} engagement
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="rounded-3xl border border-ink-100 bg-gradient-to-br from-ink-50/80 to-white p-8 shadow-[var(--shadow-card)]">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
                      What's included
                    </div>
                    <ul className="mt-5 space-y-4">
                      {s.capabilities.map((c) => (
                        <li key={c} className="flex items-start gap-3">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          </span>
                          <span className="text-[0.95rem] leading-relaxed text-ink-700">{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Engagement models */}
      <section className="border-y border-ink-100 bg-ink-50/50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Engagement models"
            title="Work with us the way that fits"
            description="No rigid packages. Choose the model that matches your timeline, budget and team — and change it as your needs evolve."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Project Delivery',
                desc: 'A fixed-scope outcome owned end-to-end by a Stellar team — from architecture through launch and handover.',
                points: ['Defined scope & milestones', 'Senior architect-led', 'Documentation & handover'],
              },
              {
                title: 'Managed Team',
                desc: 'A dedicated squad that operates as an extension of your organization, with shared rituals and roadmaps.',
                points: ['Cross-functional squad', 'Predictable monthly cost', 'Scale up or down quarterly'],
                featured: true,
              },
              {
                title: 'Staff Augmentation',
                desc: 'Vetted specialists embedded in your existing teams — on a 48-hour shortlist, contract or contract-to-hire.',
                points: ['48-hour shortlists', 'Human-screened experts', 'Contract or direct hire'],
              },
            ].map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08}>
                <div
                  className={`flex h-full flex-col rounded-2xl p-8 ${
                    m.featured
                      ? 'border border-brand-500 bg-brand-600 text-white shadow-[var(--shadow-glow)]'
                      : 'border border-ink-100 bg-white shadow-[var(--shadow-card)]'
                  }`}
                >
                  {m.featured && (
                    <span className="mb-4 inline-flex w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                      Most popular
                    </span>
                  )}
                  <h3 className={`text-xl font-bold ${m.featured ? 'text-white' : ''}`}>{m.title}</h3>
                  <p
                    className={`mt-3 flex-1 text-sm leading-relaxed ${
                      m.featured ? 'text-brand-100' : 'text-ink-500'
                    }`}
                  >
                    {m.desc}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {m.points.map((p) => (
                      <li
                        key={p}
                        className={`flex items-center gap-2 text-sm ${
                          m.featured ? 'text-white' : 'text-ink-700'
                        }`}
                      >
                        <Check
                          className={`h-4 w-4 ${m.featured ? 'text-brand-200' : 'text-brand-600'}`}
                          strokeWidth={3}
                        />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process recap */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading
          eyebrow="Our delivery model"
          title="Predictable, transparent, collaborative"
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="rounded-2xl border border-ink-100 bg-white p-7 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <step.icon className="h-5.5 w-5.5" />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-ink-100">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-base font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  )
}
