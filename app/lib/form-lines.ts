/** Champ du formulaire, intitulé dans l'email, unité facultative. */
type Line = readonly [name: string, label: string, unit?: string]

/** Met les réponses d'un formulaire en texte, sans les champs vides. */
export function formLines(data: FormData, lines: readonly Line[]): string {
  return lines
    .flatMap(([name, label, unit = '']) => {
      const answer = data
        .getAll(name)
        .map((value) => String(value).trim())
        .filter(Boolean)
        .join(', ')
      if (!answer) return []
      return label ? `${label}\n${answer}${unit}` : answer
    })
    .join('\n\n')
}
