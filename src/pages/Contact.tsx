import { useState, type FormEvent } from 'react'
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/ui/Reveal'
import { company, services, images } from '../data/content'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  const contactCards = [
    {
      icon: Mail,
      label: 'Email us',
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      icon: Phone,
      label: 'Call us',
      value: company.phone,
      href: `tel:${company.phone.replace(/[^+\d]/g, '')}`,
    },
    {
      icon: MapPin,
      label: 'Visit us',
      value: company.address,
    },
    {
      icon: Clock,
      label: 'Office hours',
      value: 'Mon–Fri · 9:00 AM – 6:00 PM ET',
    },
  ]

  return (
    <>
      <PageHeader
        breadcrumb="Contact"
        image={images.collaborate}
        eyebrow="Let's talk"
        title={
          <>
            Tell us what you're <span className="text-brand-400">building</span>
          </>
        }
        description="Share a few details and we'll get back within one business day — with the right architect, recruiter, or both."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Contact info */}
          <Reveal>
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Get in touch</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-500">
                Whether you're scoping a new platform, modernizing the cloud, or need vetted
                specialists fast, we're ready to help. No pushy sales calls — just a straight
                conversation about your goals.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {contactCards.map((c) => {
                  const inner = (
                    <div className="flex h-full items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-[var(--shadow-card)] transition-colors hover:border-brand-200">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                        <c.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                          {c.label}
                        </div>
                        <div className="mt-1 text-sm font-medium text-ink-800">{c.value}</div>
                      </div>
                    </div>
                  )
                  return c.href ? (
                    <a key={c.label} href={c.href} className="block">
                      {inner}
                    </a>
                  ) : (
                    <div key={c.label}>{inner}</div>
                  )
                })}
              </div>

              <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50/60 p-6">
                <div className="font-semibold text-ink-900">Looking for a role?</div>
                <p className="mt-1.5 text-sm text-ink-600">
                  We're always meeting strong Data, AI and Cloud professionals. Send your résumé to{' '}
                  <a href={`mailto:${company.recruiting}`} className="link-underline">
                    {company.recruiting}
                  </a>
                  .
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-ink-100 bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
              {sent ? (
                <div className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">Thanks — message received</h3>
                  <p className="mt-3 max-w-sm text-ink-500">
                    A member of our team will reach out within one business day. We're looking
                    forward to learning more about your project.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="btn-ghost mt-7"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" name="name" placeholder="Jane Doe" required />
                    <Field
                      label="Work email"
                      name="email"
                      type="email"
                      placeholder="jane@company.com"
                      required
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Company" name="company" placeholder="Acme Inc." />
                    <Field label="Phone" name="phone" type="tel" placeholder="(555) 000-0000" />
                  </div>

                  <div>
                    <label
                      htmlFor="interest"
                      className="mb-1.5 block text-sm font-semibold text-ink-800"
                    >
                      How can we help?
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a service…
                      </option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                      <option value="talent">Hiring / staffing</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-semibold text-ink-800"
                    >
                      Project details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us about your goals, timeline and any constraints…"
                      className="w-full resize-none rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-colors placeholder:text-ink-300 focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Send message
                    <Send className="h-4 w-4" />
                  </button>
                  <p className="text-center text-xs text-ink-400">
                    By submitting, you agree to be contacted about your inquiry. We never share your
                    information.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-ink-800">
        {label}
        {required && <span className="text-brand-600"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-colors placeholder:text-ink-300 focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
      />
    </div>
  )
}
