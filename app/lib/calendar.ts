export type TimeSlot = { start: string; end: string }

export type PlacedSlot<T extends TimeSlot> = {
  slot: T
  /** Colonne occupée quand plusieurs créneaux se chevauchent, à partir de 0. */
  lane: number
  /** Nombre de colonnes du groupe de créneaux qui se chevauchent. */
  lanes: number
}

/** « 14:45 » devient 885. */
export function toMinutes(time: string): number {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time)
  if (!match) throw new Error(`Heure invalide : ${time}`)
  return Number(match[1]) * 60 + Number(match[2])
}

/**
 * Place les créneaux d'une journée côte à côte quand ils se chevauchent.
 * Un créneau seul prend toute la largeur.
 */
export function placeSlots<T extends TimeSlot>(
  slots: readonly T[],
): PlacedSlot<T>[] {
  const sorted = [...slots].sort(
    (a, b) =>
      toMinutes(a.start) - toMinutes(b.start) ||
      toMinutes(a.end) - toMinutes(b.end),
  )
  const placed: PlacedSlot<T>[] = []
  let group: PlacedSlot<T>[] = []
  let laneEnds: number[] = []

  const closeGroup = () => {
    for (const item of group) item.lanes = laneEnds.length
    placed.push(...group)
    group = []
    laneEnds = []
  }

  for (const slot of sorted) {
    const start = toMinutes(slot.start)
    if (laneEnds.every((end) => end <= start)) closeGroup()
    const free = laneEnds.findIndex((end) => end <= start)
    const lane = free === -1 ? laneEnds.length : free
    laneEnds[lane] = toMinutes(slot.end)
    group.push({ slot, lane, lanes: 1 })
  }
  closeGroup()
  return placed
}
