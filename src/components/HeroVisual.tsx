import { motion } from 'framer-motion'
import { Database, BrainCircuit, Cloud, Activity, TrendingUp } from 'lucide-react'

/** A vector "data platform" visual — animated dashboard, pipeline nodes and floating chips. */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      {/* glow */}
      <div
        className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-400/30 to-accent-500/20 blur-3xl"
        aria-hidden="true"
      />

      {/* main dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/60 bg-white/90 p-5 shadow-[0_30px_80px_-30px_rgba(13,42,90,0.45)] backdrop-blur"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
              <Activity className="h-4 w-4" />
            </span>
            <div>
              <div className="text-xs font-semibold text-ink-900">Platform Health</div>
              <div className="text-[0.6rem] text-ink-400">Real-time pipeline</div>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[0.6rem] font-semibold text-emerald-600">
            ● Operational
          </span>
        </div>

        {/* chart */}
        <div className="mt-5 h-28 w-full">
          <svg viewBox="0 0 320 120" className="h-full w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0 95 L40 80 L80 88 L120 55 L160 64 L200 36 L240 44 L280 20 L320 28"
              fill="none"
              stroke="#2563eb"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 0.3, ease: 'easeInOut' }}
            />
            <motion.path
              d="M0 95 L40 80 L80 88 L120 55 L160 64 L200 36 L240 44 L280 20 L320 28 L320 120 L0 120 Z"
              fill="url(#area)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            />
          </svg>
        </div>

        {/* mini stats */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[
            { k: 'Throughput', v: '1.4M/s' },
            { k: 'Models live', v: '24' },
            { k: 'Uptime', v: '99.98%' },
          ].map((s) => (
            <div key={s.k} className="rounded-xl bg-ink-50 px-3 py-2.5">
              <div className="text-sm font-bold text-ink-900">{s.v}</div>
              <div className="text-[0.58rem] font-medium uppercase tracking-wide text-ink-400">
                {s.k}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* floating chips */}
      <FloatingChip
        className="left-[-4%] top-[12%]"
        delay={0.5}
        icon={<Database className="h-4 w-4 text-brand-600" />}
        title="Data Platform"
        sub="Snowflake · dbt"
      />
      <FloatingChip
        className="right-[-6%] top-[34%]"
        delay={0.8}
        icon={<BrainCircuit className="h-4 w-4 text-accent-500" />}
        title="AI / ML"
        sub="Models in prod"
      />
      <FloatingChip
        className="bottom-[8%] left-[2%]"
        delay={1.1}
        icon={<Cloud className="h-4 w-4 text-brand-500" />}
        title="Cloud"
        sub="AWS · Azure · GCP"
      />
      <FloatingChip
        className="bottom-[16%] right-[-2%]"
        delay={1.3}
        icon={<TrendingUp className="h-4 w-4 text-emerald-500" />}
        title="+38% insight"
        sub="time-to-decision"
      />
    </div>
  )
}

function FloatingChip({
  className = '',
  delay = 0,
  icon,
  title,
  sub,
}: {
  className?: string
  delay?: number
  icon: React.ReactNode
  title: string
  sub: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: 'backOut' }}
      className={`animate-float absolute flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/95 px-3.5 py-2.5 shadow-[0_16px_40px_-16px_rgba(13,42,90,0.35)] backdrop-blur ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink-50">{icon}</span>
      <div className="leading-tight">
        <div className="text-xs font-semibold text-ink-900">{title}</div>
        <div className="text-[0.6rem] text-ink-400">{sub}</div>
      </div>
    </motion.div>
  )
}
