import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  light?: boolean
}) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'
  return (
    <Reveal>
      <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2
          className={`text-3xl font-bold sm:text-4xl md:text-[2.6rem] md:leading-[1.1] ${
            light ? 'text-white' : ''
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`text-lg leading-relaxed ${light ? 'text-brand-100/90' : 'text-ink-500'}`}>
            {description}
          </p>
        )}
      </div>
    </Reveal>
  )
}
