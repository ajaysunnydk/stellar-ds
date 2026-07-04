import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CTASection from '../components/CTASection'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { industries, images } from '../data/content'

const outcomes = [
  'Single source of truth across siloed systems',
  'Audit-ready governance, lineage and access controls',
  'AI and forecasting that holds up in production',
  'Cloud platforms that scale with demand and cost',
]

export default function Industries() {
  return (
    <>
      <PageHeader
        breadcrumb="Industries"
        image={images.operations}
        eyebrow="Sectors we serve"
        title={
          <>
            Domain depth in <span className="text-brand-400">data-intensive</span> industries
          </>
        }
        description="We've spent 15+ years inside regulated, complex environments — so we understand your data, your constraints, and the standards you're held to before we write a line of code."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 3) * 0.08}>
              <div className="card-hover group flex h-full flex-col">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)]">
                  <ind.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{ind.name}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-500">{ind.blurb}</p>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"
                >
                  Talk to a specialist
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Outcomes band */}
      <section className="border-y border-ink-100 bg-ink-50/50 py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            align="left"
            eyebrow="Common outcomes"
            title="Different industries, the same goals"
            description="The vocabulary changes from sector to sector, but the destination rarely does. Here's what teams consistently ask us to deliver."
          />
          <Reveal>
            <ul className="grid gap-4 sm:grid-cols-2">
              {outcomes.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-white p-5 shadow-[var(--shadow-card)]"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-ink-700">{o}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Compliance strip */}
      <section className="container-x py-20 md:py-24">
        <SectionHeading
          eyebrow="Built for trust"
          title="Compliance is part of the build"
          description="We design controls and documentation in from day one, so your platforms stand up to the standards your industry demands."
        />
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {['HIPAA', 'SOC 2', 'GxP / GMP', 'SOX', 'GDPR', 'CSV', 'ISO 27001', 'PCI DSS'].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-xl border border-ink-100 bg-white px-5 py-3 text-sm font-semibold text-ink-700 shadow-[0_2px_8px_-4px_rgba(16,24,40,0.1)]"
              >
                {badge}
              </span>
            ),
          )}
        </div>
      </section>

      <CTASection />
    </>
  )
}
