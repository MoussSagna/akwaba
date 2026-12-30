/** Un morceau de la politique. Les adresses web et email deviennent des liens. */
export type LegalBlock =
  | string
  | { heading: string }
  /** Texte précédé d'un libellé en gras, deux-points compris. */
  | { label: string; text: string }
  | { list: readonly string[] }
  /** Liste « intitulé, valeur » : coordonnées, prestataires, durées. */
  | { rows: readonly (readonly [label: string, value: string])[] }
  /** Encadré pour un passage que le visiteur ne doit pas manquer. */
  | { notice: readonly LegalBlock[] }

/** Un texte juridique : des articles numérotés, repérés par leur identifiant. */
export type LegalSections<Id extends string = string> = Record<
  Id,
  { title: string; blocks: readonly LegalBlock[] }
>
