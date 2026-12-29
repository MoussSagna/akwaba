import { SectionTitle } from '~/components/section-title'
import {
  days,
  sessions,
  type Session,
  type SessionKind,
} from '~/content/programme'
import { teacherName } from '~/content/teachers'
import { useI18n } from '~/i18n/use-i18n'
import { placeSlots, toMinutes, type PlacedSlot } from '~/lib/calendar'
import { formatDay, formatNames } from '~/lib/format'
import { cn } from '~/lib/utils'

const HOUR_REM = 5
const firstHour = Math.floor(
  Math.min(...sessions.map((s) => toMinutes(s.start))) / 60,
)
const lastHour = Math.ceil(
  Math.max(...sessions.map((s) => toMinutes(s.end))) / 60,
)
const hours = Array.from(
  { length: lastHour - firstHour + 1 },
  (_, index) => firstHour + index,
)

const kinds: readonly SessionKind[] = ['class', 'beginners', 'party']
const kindClass: Record<SessionKind, string> = {
  class: 'bg-cream text-plum',
  beginners: 'bg-peach text-plum',
  party: 'bg-flame text-white',
}

const offset = (time: string) => (toMinutes(time) / 60 - firstHour) * HOUR_REM

export function ProgrammeCalendar() {
  const { locale, t } = useI18n()

  return (
    <section
      id="programme"
      aria-labelledby="programme-title"
      className="bg-plum gutter py-12 text-cream"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <SectionTitle id="programme-title">{t.programme.title}</SectionTitle>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base">
          {kinds.map((kind) => (
            <li key={kind} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={cn('size-4 rounded-sm', kindClass[kind])}
              />
              {t.programme[kind]}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
        {days.map((day) => {
          const label = formatDay(day.date, locale)
          return (
            <div key={day.id} className="min-w-0">
              <h3 className="mb-6 font-condensed text-3xl leading-none font-bold uppercase">
                {label.weekday} <span className="text-peach">{label.date}</span>
              </h3>
              <div
                className="relative mb-3"
                style={{ height: `${(lastHour - firstHour) * HOUR_REM}rem` }}
              >
                <HourLines />
                <ol
                  data-reveal="list"
                  className="absolute inset-y-0 right-0 left-13"
                >
                  {placeSlots(sessions.filter((s) => s.day === day.id)).map(
                    (placed) => (
                      <SessionCard key={placed.slot.id} placed={placed} />
                    ),
                  )}
                </ol>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function HourLines() {
  return (
    <div aria-hidden="true">
      {hours.map((hour) => (
        <div
          key={hour}
          className="absolute inset-x-0 border-t border-plum-line"
          style={{ top: `${(hour - firstHour) * HOUR_REM}rem` }}
        >
          <span className="absolute -top-2.5 left-0 bg-plum pr-2 text-sm leading-5 text-sand">
            {hour}:00
          </span>
        </div>
      ))}
    </div>
  )
}

function SessionCard({ placed }: { placed: PlacedSlot<Session> }) {
  const { locale, t } = useI18n()
  const { slot: session, lane, lanes } = placed
  const names = formatNames(session.teachers.map(teacherName), locale)

  return (
    <li
      className="absolute p-0.5"
      style={{
        top: `${offset(session.start)}rem`,
        height: `${offset(session.end) - offset(session.start)}rem`,
        left: `${(lane / lanes) * 100}%`,
        width: `${100 / lanes}%`,
      }}
    >
      <div
        className={cn(
          'h-full overflow-hidden rounded-md px-3 py-2',
          kindClass[session.kind],
        )}
      >
        <p className="text-sm leading-tight font-bold whitespace-nowrap">
          <time>{session.start}</time>–<time>{session.end}</time>
        </p>
        <h4 className="mt-0.5 font-condensed text-[1.3125rem] leading-[1.1] font-bold">
          {session.title[locale]}
        </h4>
        {names && (
          <p className="mt-0.5 text-[0.9375rem] leading-tight">{names}</p>
        )}
        {session.kind === 'beginners' && (
          <p className="sr-only">{t.programme.beginners}</p>
        )}
      </div>
    </li>
  )
}
