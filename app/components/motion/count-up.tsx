import { useEffect, useRef, useState } from 'react'

const DURATION_MS = 1400

/** Compte jusqu'à `value` quand le nombre arrive à l'écran. */
export function CountUp({
  value,
  prefix = '',
}: {
  value: number
  prefix?: string
}) {
  const element = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    if (!element.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const progress = Math.min(Math.max(now - start, 0) / DURATION_MS, 1)
        setShown(Math.round(value * (1 - (1 - progress) ** 4)))
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    observer.observe(element.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span ref={element}>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        {shown}
      </span>
      <span className="sr-only">
        {prefix}
        {value}
      </span>
    </span>
  )
}
