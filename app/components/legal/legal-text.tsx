import type { LegalBlock } from '~/content/legal/types'

const LINK =
  /([\w.-]+@[\w-]+(?:\.[a-z]+)+|https:\/\/[\w./-]+\w|www\.[\w-]+(?:\.[a-z]+)+)/

function hrefFor(address: string): string {
  if (address.includes('@')) return `mailto:${address}`
  return address.startsWith('https://') ? address : `https://${address}`
}

/** Texte dont les adresses web et email sont cliquables. */
function Linkified({ children }: { children: string }) {
  // Avec un groupe capturant, split() place les adresses aux rangs impairs.
  return children.split(LINK).map((part, index) =>
    index % 2 === 0 ? (
      part
    ) : (
      <a
        key={index}
        href={hrefFor(part)}
        className="font-bold underline underline-offset-4 hover:decoration-2"
      >
        {part}
      </a>
    ),
  )
}

/** Paragraphes, listes et encadrés d'un texte juridique. */
export function LegalText({ blocks }: { blocks: readonly LegalBlock[] }) {
  return blocks.map((block, index) => <Block key={index} block={block} />)
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') {
    return (
      <p>
        <Linkified>{block}</Linkified>
      </p>
    )
  }
  if ('heading' in block) {
    return (
      <h3 className="pt-5 font-condensed text-2xl leading-tight font-bold">
        {block.heading}
      </h3>
    )
  }
  if ('list' in block) {
    return (
      <ul className="list-disc space-y-2 pl-5 marker:text-flame">
        {block.list.map((item) => (
          <li key={item}>
            <Linkified>{item}</Linkified>
          </li>
        ))}
      </ul>
    )
  }
  if ('rows' in block) {
    return (
      <dl>
        {block.rows.map(([label, value]) => (
          <div
            key={label}
            className="grid gap-x-8 gap-y-1 border-t border-border py-3.5 sm:grid-cols-[14rem_1fr]"
          >
            <dt className="font-bold">{label}</dt>
            <dd className="wrap-anywhere">
              <Linkified>{value}</Linkified>
            </dd>
          </div>
        ))}
      </dl>
    )
  }
  if ('notice' in block) {
    return (
      <div className="space-y-4 rounded-lg bg-plum p-5 text-cream sm:p-8 [&_li]:marker:text-flame-bright">
        <LegalText blocks={block.notice} />
      </div>
    )
  }
  return (
    <p>
      <strong>{block.label}</strong> <Linkified>{block.text}</Linkified>
    </p>
  )
}
