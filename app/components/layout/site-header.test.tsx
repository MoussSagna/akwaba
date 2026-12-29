import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'

import { SiteHeader } from './site-header'

it('ferme le menu du téléphone après un clic sur un lien', async () => {
  render(
    <MemoryRouter initialEntries={['/fr']}>
      <SiteHeader overlay />
    </MemoryRouter>,
  )
  await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
  const menu = screen.getByRole('dialog', { name: 'Menu' })
  expect(menu).toBeInTheDocument()
  await userEvent.click(screen.getByRole('link', { name: 'Programme' }))
  await waitFor(() => expect(menu).not.toBeInTheDocument())
})

it('prend un fond quand on défile', () => {
  render(
    <MemoryRouter initialEntries={['/fr']}>
      <SiteHeader overlay />
    </MemoryRouter>,
  )
  const header = screen.getByRole('banner')
  expect(header).toHaveAttribute('data-scrolled', 'false')
  window.scrollY = 300
  fireEvent.scroll(window)
  expect(header).toHaveAttribute('data-scrolled', 'true')
  window.scrollY = 0
  fireEvent.scroll(window)
  expect(header).toHaveAttribute('data-scrolled', 'false')
})

function currentLink() {
  return screen
    .getAllByRole('link')
    .filter((link) => link.hasAttribute('aria-current'))
    .map((link) => link.textContent)
}

it.each([
  ['/fr', 'Accueil'],
  ['/fr/identite', 'Identité'],
  ['/fr/line-up', 'Line-up'],
  ['/fr/editions', 'Éditions'],
  ['/edizioni/', 'Edizioni'],
])('marque la page en cours dans le menu : %s', (path, label) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <SiteHeader overlay={false} />
    </MemoryRouter>,
  )
  expect(currentLink()).toEqual([label])
})

it('marque la section en cours de lecture à la place de la page', () => {
  render(
    <MemoryRouter initialEntries={['/fr/line-up']}>
      <SiteHeader overlay={false} />
      <section id="programme" />
    </MemoryRouter>,
  )
  const section = document.getElementById('programme')!
  const place = (top: number) => {
    section.getBoundingClientRect = () => new DOMRect(0, top, 100, 900)
    fireEvent.scroll(window)
  }
  place(80)
  expect(currentLink()).toEqual(['Programme'])
  place(2000)
  expect(currentLink()).toEqual(['Line-up'])
})
