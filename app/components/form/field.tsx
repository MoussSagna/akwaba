import type { ReactNode } from 'react'

/** Un champ et son étiquette, avec une précision facultative. */
export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-bold">
        {label}
        {hint && <span className="font-normal"> ({hint})</span>}
      </span>
      {children}
    </label>
  )
}

/** Un groupe de cases ou de choix sous une même question. */
export function FieldGroup({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-bold">
        {label}
        {hint && <span className="font-normal"> ({hint})</span>}
      </legend>
      {children}
    </fieldset>
  )
}

/** Case à cocher ou bouton radio, avec une zone cliquable de 44 px. */
export function Choice({
  type,
  name,
  value,
}: {
  type: 'checkbox' | 'radio'
  name: string
  value: string
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border-2 border-input bg-card px-4 py-2 has-checked:border-flame has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50">
      <input
        type={type}
        name={name}
        value={value}
        className="size-5 shrink-0 accent-flame outline-none"
      />
      {value}
    </label>
  )
}
