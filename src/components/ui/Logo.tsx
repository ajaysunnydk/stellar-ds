import { company } from '../../data/content'

export default function Logo({
  className = '',
  variant = 'dark',
}: {
  className?: string
  variant?: 'dark' | 'light'
}) {
  const textColor = variant === 'light' ? 'text-white' : 'text-ink-950'
  const subColor = variant === 'light' ? 'text-brand-200' : 'text-brand-600'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" aria-hidden="true">
          <path
            d="M12 2.5l2.6 5.5 6 .7-4.4 4.1 1.2 5.9L12 21.3 6.6 18.7l1.2-5.9L3.4 8.7l6-.7L12 2.5z"
            fill="currentColor"
            opacity="0.95"
          />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent-400 ring-2 ring-white/70" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.05rem] font-bold tracking-tight ${textColor}`}>
          Stellar<span className={subColor}>Data</span>
        </span>
        <span
          className={`text-[0.6rem] font-semibold uppercase tracking-[0.22em] ${
            variant === 'light' ? 'text-brand-200/80' : 'text-ink-400'
          }`}
        >
          Solutions
        </span>
      </span>
    </span>
  )
}

export const companyName = company.name
