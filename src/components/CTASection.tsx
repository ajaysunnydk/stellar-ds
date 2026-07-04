import { Link } from 'react-router-dom'
import { ArrowRight, PhoneCall } from 'lucide-react'
import Reveal from './ui/Reveal'
import { images } from '../data/content'

export default function CTASection() {
  return (
    <section className="container-x py-20 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl px-7 py-14 text-center shadow-[var(--shadow-glow)] sm:px-12 md:py-20">
          <img
            src={images.handshake}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-brand-800/95 via-brand-700/92 to-brand-900/95"
            aria-hidden="true"
          />
          <div className="bg-grid-dark absolute inset-0 opacity-50 mask-fade-b" aria-hidden="true" />
          <div
            className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-brand-400/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-[2.7rem] md:leading-[1.1]">
              Ready to turn your data into momentum?
            </h2>
            <p className="mt-5 text-lg text-brand-100">
              Tell us what you're trying to achieve. We'll bring the architecture, the engineers, or
              both — and a clear plan to get there.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/contact" className="btn-white">
                Book a consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+19195550142"
                className="btn border border-white/30 text-white hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4" />
                Talk to an expert
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
