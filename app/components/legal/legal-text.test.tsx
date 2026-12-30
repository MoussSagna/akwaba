import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { LegalText } from './legal-text'

it('rend cliquables les adresses, sans la ponctuation qui suit', () => {
  render(
    <LegalText
      blocks={[
        'Scrivere a info@akwabafestival.it.',
        { list: ['Il sito web www.akwabafestival.it;'] },
      ]}
    />,
  )
  expect(
    screen.getByRole('link', { name: 'info@akwabafestival.it' }),
  ).toHaveAttribute('href', 'mailto:info@akwabafestival.it')
  expect(
    screen.getByRole('link', { name: 'www.akwabafestival.it' }),
  ).toHaveAttribute('href', 'https://www.akwabafestival.it')
})
