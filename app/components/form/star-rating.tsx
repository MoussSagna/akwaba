import { StarIcon } from 'lucide-react'
import { useState } from 'react'

import { useI18n } from '~/i18n/use-i18n'
import { cn } from '~/lib/utils'

const STARS = [1, 2, 3, 4, 5]

/** Note de 1 à 5 étoiles : cinq boutons radio, utilisables au clavier. */
export function StarRating({ name }: { name: string }) {
  const { t } = useI18n()
  const [rating, setRating] = useState(0)

  return (
    <div className="w-fit">
      <div className="flex">
        {STARS.map((star) => (
          <label
            key={star}
            className="relative flex size-13 items-center justify-center rounded-md has-focus-visible:ring-[3px] has-focus-visible:ring-ring"
          >
            <input
              type="radio"
              name={name}
              value={star}
              required
              checked={rating === star}
              onChange={() => setRating(star)}
              aria-label={`${star}/5`}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <StarIcon
              aria-hidden="true"
              className={cn(
                'pointer-events-none size-10 text-flame transition-colors',
                star <= rating && 'fill-current',
              )}
            />
          </label>
        ))}
      </div>
      <p className="mt-1 flex justify-between text-[0.9375rem]">
        <span>{t.feedback.lowest}</span>
        <span>{t.feedback.highest}</span>
      </p>
    </div>
  )
}
