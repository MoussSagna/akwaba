import { describe, expect, it } from 'vitest'

import { sessions } from '~/content/programme'

import { placeSlots, toMinutes } from './calendar'

const slot = (start: string, end: string) => ({ start, end })

describe('toMinutes', () => {
  it('convertit une heure en minutes', () => {
    expect(toMinutes('14:45')).toBe(885)
  })

  it('refuse une heure mal écrite', () => {
    expect(() => toMinutes('9:5')).toThrow('Heure invalide')
    expect(() => toMinutes('24:00')).toThrow('Heure invalide')
  })
})

describe('placeSlots', () => {
  it('donne toute la largeur à des créneaux qui se suivent', () => {
    const placed = placeSlots([slot('12:00', '13:00'), slot('10:00', '12:00')])
    expect(placed.map((p) => [p.slot.start, p.lane, p.lanes])).toEqual([
      ['10:00', 0, 1],
      ['12:00', 0, 1],
    ])
  })

  it('partage la largeur entre des créneaux simultanés', () => {
    const placed = placeSlots([slot('10:00', '12:00'), slot('11:00', '13:00')])
    expect(placed.map((p) => [p.lane, p.lanes])).toEqual([
      [0, 2],
      [1, 2],
    ])
  })

  it('ne superpose jamais deux cours du programme', () => {
    for (const day of ['saturday', 'sunday'] as const) {
      const placed = placeSlots(sessions.filter((s) => s.day === day))
      for (const a of placed) {
        for (const b of placed) {
          if (a === b || a.lane !== b.lane) continue
          const apart =
            toMinutes(a.slot.end) <= toMinutes(b.slot.start) ||
            toMinutes(b.slot.end) <= toMinutes(a.slot.start)
          expect(apart, `${a.slot.id} et ${b.slot.id}`).toBe(true)
        }
      }
    }
  })
})
