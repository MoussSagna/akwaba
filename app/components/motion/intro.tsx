import { useEffect } from 'react'

/**
 * À exécuter dans <head>, avant le premier affichage : l'ouverture ne se joue
 * qu'une fois par visite.
 */
export const introScript = `try{if(sessionStorage.getItem('intro'))document.documentElement.dataset.intro='seen';sessionStorage.setItem('intro','1')}catch{}`

const INTRO_END_MS = 3500

/** Rideau d'ouverture. L'animation est en CSS : elle n'attend pas React. */
export function Intro() {
  useEffect(() => {
    // Ensuite, les pages s'animent sans attendre la fin du rideau.
    const timer = setTimeout(() => {
      document.documentElement.dataset.intro = 'seen'
    }, INTRO_END_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-panel intro-panel-back bg-flame" />
      <div className="intro-panel flex items-center justify-center bg-plum">
        <img
          src="/images/logo-light.webp"
          alt=""
          width={420}
          height={401}
          className="intro-logo h-auto w-[min(60vw,20rem)]"
        />
      </div>
    </div>
  )
}
