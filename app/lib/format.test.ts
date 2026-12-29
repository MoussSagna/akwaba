import { expect, it } from 'vitest'

import { formatDay, formatPriceChoice } from './format'

it('écrit les prix selon la langue', () => {
  expect(formatPriceChoice([30, 50, 60], 'fr').replace(/\s/g, ' ')).toBe(
    '30 €, 50 € ou 60 €',
  )
  expect(formatPriceChoice([40], 'en')).toBe('€40')
})

it('écrit le jour et la date selon la langue', () => {
  expect(formatDay('2026-10-24', 'it')).toEqual({
    weekday: 'sabato',
    date: '24 ottobre',
  })
})
