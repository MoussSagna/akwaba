import { flushSync } from 'react-dom'

/**
 * Applique un changement d'état avec une transition du navigateur.
 * Sans prise en charge, ou si les animations sont réduites, il est immédiat.
 */
export async function withViewTransition(update: () => void) {
  const reduced = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)',
  ).matches
  if (reduced || !document.startViewTransition) {
    flushSync(update)
    return
  }
  const transition = document.startViewTransition(() => flushSync(update))
  // Une transition interrompue par une autre n'est pas une erreur.
  await transition.finished.catch(() => undefined)
}
