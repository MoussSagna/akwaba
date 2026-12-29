import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'

import { sessions } from '~/content/programme'

import { ProgrammeCalendar } from './programme-calendar'

const show = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ProgrammeCalendar />
    </MemoryRouter>,
  )

it('affiche tous les cours, avec horaires et enseignants', () => {
  show('/fr/line-up')
  expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(
    sessions.length,
  )
  const session = screen
    .getByRole('heading', { name: 'Coupé-décalé et ndombolo' })
    .closest('li')!
  expect(within(session).getByText('10:30')).toBeInTheDocument()
  expect(within(session).getByText('12:00')).toBeInTheDocument()
  expect(
    within(session).getByText('Manu Ange, Carlos et Momo'),
  ).toBeInTheDocument()
})

it.each([
  ['/line-up', 'Il programma', 'sabato 24 ottobre'],
  ['/fr/line-up', 'Le programme', 'samedi 24 octobre'],
  ['/en/line-up', 'The programme', 'Saturday 24 October'],
])('traduit le titre et les jours sur %s', (path, title, day) => {
  show(path)
  expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: day })).toBeInTheDocument()
})
