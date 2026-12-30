/** Adresse `mailto:` avec l'objet et le texte déjà remplis. */
export function mailtoHref(to: string, subject: string, body = ''): string {
  const params = [
    `subject=${encodeURIComponent(subject)}`,
    // La norme des emails demande des fins de ligne CRLF.
    body && `body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`,
  ]
  return `mailto:${to}?${params.filter(Boolean).join('&')}`
}

/** Ouvre l'application email du visiteur. */
export function openEmail(href: string) {
  window.location.assign(href)
}
