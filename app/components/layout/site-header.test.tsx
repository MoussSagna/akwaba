import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'

import { SiteHeader } from './site-header'

it.each(['Programme', 'English'])(
  'ferme le menu du téléphone après un clic sur %s',
  async (name) => {
    render(
      <MemoryRouter initialEntries={['/fr']}>
        <SiteHeader overlay />
      </MemoryRouter>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
    const menu = screen.getByRole('dialog', { name: 'Menu' })
    expect(menu).toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name }))
    await waitFor(() => expect(menu).not.toBeInTheDocument())
  },
)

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
