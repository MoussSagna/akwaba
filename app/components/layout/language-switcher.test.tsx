import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'

import { LanguageSwitcher } from './language-switcher'

async function openAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageSwitcher />
    </MemoryRouter>,
  )
  await userEvent.click(screen.getByRole('button', { name: /Français/ }))
}

const language = (name: string) => screen.getByRole('menuitem', { name })

it('garde la page courante en changeant de langue', async () => {
  await openAt('/fr/line-up')
  expect(language('Italiano')).toHaveAttribute('href', '/line-up')
  expect(language('English')).toHaveAttribute('href', '/en/line-up')
  expect(language('Français')).toHaveAttribute('aria-current', 'true')
})

it("traduit l'adresse de la page", async () => {
  await openAt('/fr/identite')
  expect(language('Italiano')).toHaveAttribute('href', '/identita')
})

it("renvoie vers l'accueil depuis une adresse inconnue", async () => {
  await openAt('/fr/inconnue')
  expect(language('English')).toHaveAttribute('href', '/en')
})

it('change de langue au clavier et ferme la liste', async () => {
  await openAt('/fr/line-up')
  language('English').focus()
  await userEvent.keyboard('{Enter}')
  expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  expect(
    screen.getByRole('button', { name: 'Language: English' }),
  ).toBeInTheDocument()
})
