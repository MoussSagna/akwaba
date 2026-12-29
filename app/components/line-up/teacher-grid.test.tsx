import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'

import { locales } from '~/i18n/config'
import { teacherBios } from '~/content/teacher-bios'

import { TeacherGrid } from './teacher-grid'

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <TeacherGrid />
    </MemoryRouter>,
  )

it('ouvre la fiche au clic, puis rend le focus à la carte', async () => {
  renderAt('/fr/line-up')
  const card = screen.getByRole('button', { name: 'Vanessa' })
  await userEvent.click(card)

  const dialog = within(screen.getByRole('dialog', { name: 'Vanessa' }))
  expect(dialog.getByText(/Née à Crémone/)).toBeInTheDocument()
  expect(dialog.getByText('dimanche 25 octobre, 12:15–13:45')).toBeVisible()
  expect(dialog.getByRole('link', { name: /Instagram/ })).toHaveAttribute(
    'href',
    'https://www.instagram.com/lavanilicious/',
  )

  await userEvent.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(card).toHaveFocus()
})

it("n'affiche pas de réseau quand on n'en connaît pas", async () => {
  renderAt('/line-up')
  await userEvent.click(screen.getByRole('button', { name: 'Momo' }))
  const dialog = within(screen.getByRole('dialog', { name: 'Momo' }))
  expect(dialog.getByText(/pionieri in Italia/)).toBeInTheDocument()
  expect(dialog.queryByRole('link')).not.toBeInTheDocument()
})

it.each(Object.entries(teacherBios))(
  'a la même biographie dans les trois langues : %s',
  (_, bio) => {
    const lengths = locales.map((locale) => bio[locale].length)
    expect(new Set(lengths).size).toBe(1)
  },
)
