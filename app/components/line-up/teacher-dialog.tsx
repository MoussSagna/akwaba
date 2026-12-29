import { useRef, type CSSProperties } from 'react'

import { SocialIcon } from '~/components/layout/social-icon'
import { Dialog, DialogContent, DialogTitle } from '~/components/ui/dialog'
import { days, sessions } from '~/content/programme'
import { teacherBios } from '~/content/teacher-bios'
import type { Teacher, TeacherId } from '~/content/teachers'
import { useI18n } from '~/i18n/use-i18n'
import { formatDay } from '~/lib/format'

const step = (index: number): CSSProperties => ({ '--step': index })

/** Fiche d'un enseignant : photo, réseaux, cours et biographie. */
export function TeacherDialog({
  teacher,
  onClose,
  onClosed,
}: {
  teacher: (Teacher & { id: TeacherId }) | null
  onClose: () => void
  /** Rend le focus à la carte d'où vient la fiche. */
  onClosed: () => void
}) {
  const { locale, t } = useI18n()
  const scroller = useRef<HTMLDivElement>(null)
  if (!teacher) return null

  const classes = sessions.filter((session) =>
    session.teachers.includes(teacher.id),
  )

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        closeLabel={t.lineUp.close}
        aria-describedby={undefined}
        overlayClassName="[view-transition-name:teacher-overlay]"
        className="max-w-5xl [view-transition-name:teacher-card]"
        onOpenAutoFocus={(event) => {
          // Le texte reçoit le focus : les flèches du clavier le font défiler.
          event.preventDefault()
          scroller.current?.focus()
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onClosed()
        }}
      >
        <div
          ref={scroller}
          tabIndex={-1}
          className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain outline-none md:grid md:max-h-[min(44rem,calc(100dvh-3rem))] md:grid-cols-[2fr_3fr]"
        >
          <div className="aspect-square overflow-hidden [view-transition-name:teacher-photo] md:sticky md:top-0 md:aspect-auto md:h-[min(44rem,calc(100dvh-3rem))]">
            <img
              src={teacher.photo}
              alt=""
              className="size-full object-cover object-[50%_25%]"
            />
          </div>
          <div className="p-6 md:p-9 md:pr-16">
            <DialogTitle
              className="teacher-rise title-section text-balance"
              style={step(0)}
            >
              {teacher.name}
            </DialogTitle>
            <p
              className="teacher-rise mt-2 font-condensed text-2xl leading-tight font-bold text-flame"
              style={step(1)}
            >
              {teacher.style[locale]}
            </p>

            {teacher.instagram && (
              <a
                href={`https://www.instagram.com/${teacher.instagram}/`}
                className="teacher-rise mt-4 inline-flex min-h-11 items-center gap-3 font-bold hover:underline"
                style={step(2)}
              >
                <SocialIcon network="instagram" className="size-6" />
                <span className="sr-only">Instagram</span>@{teacher.instagram}
              </a>
            )}

            {classes.length > 0 && (
              <section
                className="teacher-rise mt-5 rounded-lg bg-sand p-4"
                style={step(3)}
              >
                <h3 className="font-condensed text-xl font-bold uppercase">
                  {t.lineUp.classes}
                </h3>
                <ul>
                  {classes.map((session) => {
                    const day = days.find(({ id }) => id === session.day)!
                    const { weekday, date } = formatDay(day.date, locale)
                    return (
                      <li key={session.id} className="mt-1">
                        <span className="font-bold">
                          {session.title[locale]}
                        </span>
                        <br />
                        <span className="inline-block first-letter:uppercase">
                          {weekday} {date}, {session.start}–{session.end}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )}

            <div className="teacher-rise mt-5 space-y-4" style={step(4)}>
              {teacherBios[teacher.id][locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
