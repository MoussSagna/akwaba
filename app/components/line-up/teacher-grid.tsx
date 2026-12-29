import { PlusIcon } from 'lucide-react'
import { useRef, useState } from 'react'

import { teachers } from '~/content/teachers'
import { useI18n } from '~/i18n/use-i18n'
import { withViewTransition } from '~/lib/view-transition'

import { TeacherDialog } from './teacher-dialog'

const PHOTO = 'teacher-photo'

/**
 * Cartes des enseignants. Au clic, la photo grandit jusqu'à sa place dans la
 * fiche, puis revient dans la carte à la fermeture.
 */
export function TeacherGrid() {
  const { locale } = useI18n()
  const [open, setOpen] = useState<(typeof teachers)[number] | null>(null)
  const photo = useRef<HTMLElement | null>(null)
  const button = useRef<HTMLButtonElement | null>(null)

  // Le navigateur relie les deux photos par leur nom. Une seule à la fois peut
  // le porter : la carte le rend à la fiche pendant qu'elle est ouverte.
  const nameCardPhoto = (name: string) => {
    if (photo.current) photo.current.style.viewTransitionName = name
  }

  function show(teacher: (typeof teachers)[number], card: HTMLButtonElement) {
    nameCardPhoto('')
    button.current = card
    photo.current = card.closest('li')!.querySelector('[data-photo]')
    nameCardPhoto(PHOTO)
    void withViewTransition(() => {
      nameCardPhoto('')
      setOpen(teacher)
    })
  }

  async function close() {
    await withViewTransition(() => {
      nameCardPhoto(PHOTO)
      setOpen(null)
    })
    nameCardPhoto('')
  }

  return (
    <>
      <ul
        data-reveal="list"
        className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7"
      >
        {teachers.map((teacher) => (
          <li key={teacher.id} className="group relative">
            <div
              data-photo
              className="relative aspect-4/5 overflow-hidden rounded-lg"
            >
              <img
                src={teacher.photo}
                alt=""
                loading="lazy"
                className="size-full object-cover object-[50%_30%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-108"
              />
              <span className="absolute right-2 bottom-2 flex size-9 items-center justify-center rounded-full bg-plum text-cream transition-[background-color,rotate] duration-300 group-hover:rotate-90 group-hover:bg-flame">
                <PlusIcon className="size-5" aria-hidden="true" />
              </span>
            </div>
            <h2 className="mt-3 font-condensed text-2xl leading-tight font-bold">
              {/* Le bouton couvre toute la carte. */}
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => show(teacher, event.currentTarget)}
                className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-[3px] focus-visible:after:ring-ring"
              >
                {teacher.name}
              </button>
            </h2>
            <p className="text-base">{teacher.style[locale]}</p>
          </li>
        ))}
      </ul>
      <TeacherDialog
        teacher={open}
        onClose={() => void close()}
        onClosed={() => button.current?.focus({ preventScroll: true })}
      />
    </>
  )
}
