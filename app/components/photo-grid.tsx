import type { Photo } from '~/content/photos'
import { useI18n } from '~/i18n/use-i18n'

/** Mur de photos en colonnes, chaque photo garde ses proportions. */
export function PhotoGrid({ photos }: { photos: readonly Photo[] }) {
  const { locale } = useI18n()

  return (
    <ul
      data-reveal="list"
      className="-mb-4 columns-2 gap-4 md:columns-3 xl:columns-4"
    >
      {photos.map((photo) => (
        <li
          key={photo.src}
          className="group mb-4 break-inside-avoid overflow-hidden rounded-lg"
        >
          <img
            src={photo.src}
            alt={photo.alt[locale]}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            className="h-auto w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
        </li>
      ))}
    </ul>
  )
}
