import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative grid min-h-[70vh] place-items-center overflow-hidden bg-ink-950 px-6 text-center text-white">
      <div className="bg-grid-dark absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/30 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative">
        <div className="font-display text-7xl font-extrabold text-brand-400 sm:text-8xl">404</div>
        <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-300">
          The page you're looking for doesn't exist or has moved. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-white">
            <Home className="h-4 w-4" />
            Back to home
          </Link>
          <Link to="/contact" className="btn border border-white/30 text-white hover:bg-white/10">
            <ArrowLeft className="h-4 w-4" />
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
