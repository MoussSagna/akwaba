import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, expect, it, vi } from 'vitest'

import type * as Mailto from '~/lib/mailto'
import { openEmail } from '~/lib/mailto'

import Contacts from '~/routes/contacts'
import Feedback from '~/routes/feedback'

vi.mock('~/lib/mailto', async (original) => ({
  ...(await original<typeof Mailto>()),
  openEmail: vi.fn(),
}))

beforeEach(() => vi.mocked(openEmail).mockClear())

function preparedEmail() {
  const url = new URL(vi.mocked(openEmail).mock.calls[0]![0])
  return {
    to: url.pathname,
    subject: url.searchParams.get('subject'),
    body: url.searchParams.get('body')?.replaceAll('\r\n', '\n'),
  }
}

it("prépare un email avec les réponses de l'avis, sans les questions vides", async () => {
  render(
    <MemoryRouter initialEntries={['/fr/avis']}>
      <Feedback />
    </MemoryRouter>,
  )
  await userEvent.click(screen.getByRole('radio', { name: '4/5' }))
  await userEvent.click(screen.getByRole('checkbox', { name: 'Musique' }))
  await userEvent.click(screen.getByRole('checkbox', { name: 'Ambiance' }))
  await userEvent.click(
    screen.getByRole('button', { name: 'Préparer mon avis' }),
  )
  expect(preparedEmail()).toEqual({
    to: 'info@akwabafestival.it',
    subject: 'Avis sur Akwaba Festival',
    body: 'Quelle note donnez-vous à l’événement\u00a0?\n4/5\n\nQu’avez-vous préféré\u00a0?\nMusique, Ambiance',
  })
  expect(screen.getByRole('status')).toHaveTextContent('Votre email est prêt')
})

it('ne prépare rien tant que la note manque', async () => {
  render(
    <MemoryRouter initialEntries={['/fr/avis']}>
      <Feedback />
    </MemoryRouter>,
  )
  await userEvent.click(
    screen.getByRole('button', { name: 'Préparer mon avis' }),
  )
  expect(openEmail).not.toHaveBeenCalled()
})

it('prépare un email depuis la page de contact', async () => {
  render(
    <MemoryRouter initialEntries={['/contatti']}>
      <Contacts />
    </MemoryRouter>,
  )
  await userEvent.type(screen.getByLabelText('Nome'), 'Ada')
  await userEvent.type(screen.getByLabelText('Email'), 'ada@example.com')
  await userEvent.type(screen.getByLabelText('Messaggio'), 'Ciao & grazie')
  await userEvent.click(screen.getByRole('button', { name: 'Prepara l’email' }))
  expect(preparedEmail().body).toBe(
    'Ciao & grazie\n\nNome\nAda\n\nEmail\nada@example.com',
  )
})
