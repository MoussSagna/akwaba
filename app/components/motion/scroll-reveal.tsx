import { useEffect } from 'react'
import { useLocation } from 'react-router'

const STAGGER_MS = 80

/**
 * Fait apparaître au défilement les éléments marqués `data-reveal`, ou chaque
 * enfant de `data-reveal="list"`.
 *
 * Le masquage se fait ici et non en CSS : sans JavaScript, tout reste visible.
 */
export function ScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const element = entry.target as HTMLElement
            element.style.setProperty(
              '--reveal-delay',
              `${index * STAGGER_MS}ms`,
            )
            element.dataset.revealState = 'shown'
            observer.unobserve(element)
          })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    const marked = document.querySelectorAll<HTMLElement>('[data-reveal]')
    for (const element of marked) {
      const targets =
        element.dataset.reveal === 'list'
          ? ([...element.children] as HTMLElement[])
          : [element]
      for (const target of targets) {
        // Déjà à l'écran ou plus haut : le masquer ferait un clignotement.
        if (target.getBoundingClientRect().top < window.innerHeight) continue
        target.dataset.revealState = 'hidden'
        observer.observe(target)
      }
    }
    return () => observer.disconnect()
  }, [pathname])

  return null
}
