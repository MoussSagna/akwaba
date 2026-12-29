import { describe, expect, it } from 'vitest'

import { allPaths, localeFromPath, pageFromPath, pathFor } from './paths'

describe('adresses', () => {
  it("sert l'italien à la racine et préfixe les autres langues", () => {
    expect(pathFor('home', 'it')).toBe('/')
    expect(pathFor('home', 'fr')).toBe('/fr')
    expect(pathFor('lineUp', 'it')).toBe('/line-up')
    expect(pathFor('lineUp', 'en')).toBe('/en/line-up')
    expect(pathFor('identity', 'it')).toBe('/identita')
  })

  it('donne une adresse unique à chaque page dans chaque langue', () => {
    const paths = allPaths()
    expect(new Set(paths).size).toBe(paths.length)
  })

  it("retrouve la langue et la page depuis l'adresse", () => {
    expect(localeFromPath('/line-up')).toBe('it')
    expect(localeFromPath('/en/line-up/')).toBe('en')
    expect(pageFromPath('/en/line-up/')).toBe('lineUp')
    expect(pageFromPath('/fr')).toBe('home')
    expect(pageFromPath('/fr/identite')).toBe('identity')
    expect(pageFromPath('/fr/inconnue')).toBeUndefined()
  })
})
