import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { Hero } from './hero'

// jsdom ne lit pas les vidéos : on simule juste ce que fait le navigateur.
let paused = true
const setMotion = (reduced: boolean) =>
  vi.stubGlobal('matchMedia', () => ({ matches: reduced }))

beforeEach(() => {
  paused = true
  const media = HTMLMediaElement.prototype
  vi.spyOn(media, 'paused', 'get').mockImplementation(() => paused)
  vi.spyOn(media, 'play').mockImplementation(function (this: HTMLElement) {
    paused = false
    this.dispatchEvent(new Event('play'))
    return Promise.resolve()
  })
  vi.spyOn(media, 'pause').mockImplementation(function (this: HTMLElement) {
    paused = true
    this.dispatchEvent(new Event('pause'))
  })
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

const show = () =>
  render(
    <MemoryRouter initialEntries={['/fr']}>
      <Hero />
    </MemoryRouter>,
  )

it('lance la vidéo et permet de la mettre en pause', async () => {
  setMotion(false)
  show()
  await userEvent.click(
    screen.getByRole('button', { name: 'Mettre la vidéo en pause' }),
  )
  expect(paused).toBe(true)
  expect(
    screen.getByRole('button', { name: 'Relancer la vidéo' }),
  ).toBeInTheDocument()
})

it('ne lance pas la vidéo si le visiteur a réduit les animations', () => {
  setMotion(true)
  show()
  expect(paused).toBe(true)
  expect(
    screen.getByRole('button', { name: 'Relancer la vidéo' }),
  ).toBeInTheDocument()
})
