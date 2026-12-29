import { useSyncExternalStore } from 'react'

/** Hauteur de l'écran, en proportion, où une section devient « en cours ». */
const READING_LINE = 0.4

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  window.addEventListener('resize', onChange)
  return () => {
    window.removeEventListener('scroll', onChange)
    window.removeEventListener('resize', onChange)
  }
}

/** Renvoie la section en cours de lecture parmi `ids`, s'il y en a une. */
export function useActiveSection(ids: string[]): string | undefined {
  return useSyncExternalStore(
    subscribe,
    () => {
      const line = window.innerHeight * READING_LINE
      return ids.find((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect()
        return box && box.top <= line && box.bottom > line
      })
    },
    () => undefined,
  )
}
