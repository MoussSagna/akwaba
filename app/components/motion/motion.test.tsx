import { act, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { CountUp } from './count-up'
import { ScrollReveal } from './scroll-reveal'

// jsdom n'a pas de mise en page : on décide ici de ce qui est à l'écran.
type Callback = (
  entries: { isIntersecting: boolean; target: Element }[],
) => void
let observers: { callback: Callback; targets: Set<Element> }[] = []

const enterScreen = (element: Element) =>
  act(() => {
    for (const { callback, targets } of observers) {
      if (targets.has(element))
        callback([{ isIntersecting: true, target: element }])
    }
  })

const setMotion = (reduced: boolean) =>
  vi.stubGlobal('matchMedia', () => ({ matches: reduced }))

beforeEach(() => {
  observers = []
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      targets = new Set<Element>()
      constructor(callback: Callback) {
        observers.push({ callback, targets: this.targets })
      }
      observe(element: Element) {
        this.targets.add(element)
      }
      unobserve(element: Element) {
        this.targets.delete(element)
      }
      disconnect() {
        this.targets.clear()
      }
    },
  )
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
    top: 5000,
  } as DOMRect)
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

const showList = () =>
  render(
    <MemoryRouter>
      <ul data-reveal="list">
        <li>Azonto</li>
        <li>Kuduro</li>
      </ul>
      <ScrollReveal />
    </MemoryRouter>,
  )

it('masque chaque élément de liste, puis le montre à son arrivée', () => {
  setMotion(false)
  showList()
  const item = screen.getByText('Azonto')
  expect(item).toHaveAttribute('data-reveal-state', 'hidden')
  enterScreen(item)
  expect(item).toHaveAttribute('data-reveal-state', 'shown')
  expect(screen.getByText('Kuduro')).toHaveAttribute(
    'data-reveal-state',
    'hidden',
  )
})

it('ne masque rien si le visiteur a réduit les animations', () => {
  setMotion(true)
  showList()
  expect(screen.getByText('Azonto')).not.toHaveAttribute('data-reveal-state')
})

it('donne tout de suite la valeur finale aux lecteurs d’écran', () => {
  setMotion(false)
  const { container } = render(<CountUp value={120} prefix="+" />)
  enterScreen(container.firstElementChild!)
  expect(container.querySelector('.sr-only')).toHaveTextContent('+120')
})
