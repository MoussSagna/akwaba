import type { Photo } from '~/content/photos'

/**
 * Bande de photos sur toute la largeur, qui avance avec le défilement.
 * Décorative : les photos sont décrites sur la page Éditions.
 */
export function PhotoBand({ photos }: { photos: readonly Photo[] }) {
  return (
    <div aria-hidden="true" className="overflow-clip bg-cream py-4">
      <div className="marquee flex w-max">
        {/* La copie évite un vide à droite sur les écrans larges. */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {photos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                loading="lazy"
                className="mr-4 h-56 w-auto max-w-none rounded-lg md:h-80"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
