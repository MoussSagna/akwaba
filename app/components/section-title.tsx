import type { ReactNode } from 'react'

import { cn } from '~/lib/utils'

/** Titre de section numéroté : « 01 — », puis le titre en capitales. */
export function SectionTitle({
  id,
  number,
  onDark = false,
  className,
  children,
}: {
  id: string
  number?: string
  onDark?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div data-reveal className={className}>
      {number && (
        <p
          aria-hidden="true"
          className={cn(
            'mb-2 font-condensed text-lg leading-none font-bold',
            onDark ? 'text-flame-bright' : 'text-flame',
          )}
        >
          {number} —
        </p>
      )}
      <h2 id={id} className="title-section text-balance">
        {children}
      </h2>
    </div>
  )
}
