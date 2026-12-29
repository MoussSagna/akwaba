import {
  ArrowRightIcon,
  CirclePlayIcon,
  PauseIcon,
  PlayIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { Button } from '~/components/ui/button'
import { site } from '~/content/site'
import { useI18n } from '~/i18n/use-i18n'

export function Hero() {
  const { t, to } = useI18n()
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const element = video.current
    if (!element) return
    // React n'écrit pas `muted` dans le HTML généré, or les navigateurs
    // refusent la lecture automatique d'une vidéo qui n'est pas muette.
    element.muted = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Lecture refusée (économie d'énergie) : l'affiche reste visible.
    element.play().catch(() => {})
  }, [])

  const toggle = () => {
    const element = video.current
    if (!element) return
    if (element.paused) element.play().catch(() => {})
    else element.pause()
  }

  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-night text-cream">
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/hero-poster.jpg"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="hero-video absolute inset-0 size-full object-cover"
      >
        <source
          src="/video/hero-portrait.mp4"
          type="video/mp4"
          media="(max-width: 700px)"
        />
        <source src="/video/hero-landscape.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-night/72 via-night/45 to-night/92"
      />

      <div className="hero-content relative flex w-full flex-col gap-6 gutter pt-40 pb-9">
        <h1 className="w-fit title-display">
          <span className="sr-only">{site.name}. </span>
          {['Learn', 'Move', 'Connect'].map((word, step) => (
            <span key={word} className="hero-line" style={{ '--step': step }}>
              <span>{word} </span>
            </span>
          ))}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 22"
            className="hero-stroke mt-0.5 ml-[22%] w-[38%] fill-flame"
          >
            <path d="M2 18Q90-4 178 6Q176 14 164 14Q80 8 2 18Z" />
          </svg>
        </h1>
        <p className="rise max-w-[25em] text-xl" style={{ '--step': 4 }}>
          {t.hero.intro}
        </p>
        <div
          className="rise flex flex-wrap items-center gap-x-6 gap-y-3.5 pr-16"
          style={{ '--step': 5 }}
        >
          <Button asChild size="lg">
            <Link to={to('identity')} viewTransition>
              {t.hero.discover}
              <ArrowRightIcon
                aria-hidden="true"
                className="transition-transform group-hover/button:translate-x-1"
              />
            </Link>
          </Button>
          <Button asChild size="lg" variant="ghost" className="px-3">
            <a href={site.social.youtube}>
              <CirclePlayIcon className="size-8" aria-hidden="true" />
              {t.hero.watch}
            </a>
          </Button>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={toggle}
          aria-label={playing ? t.hero.pause : t.hero.play}
          className="absolute right-[clamp(1.25rem,5vw,4.75rem)] bottom-9 bg-night/55"
        >
          {playing ? (
            <PauseIcon fill="currentColor" aria-hidden="true" />
          ) : (
            <PlayIcon fill="currentColor" aria-hidden="true" />
          )}
        </Button>
      </div>
    </section>
  )
}
