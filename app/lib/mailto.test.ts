import { expect, it } from 'vitest'

import { mailtoHref } from './mailto'

it("protège les caractères spéciaux de l'objet et du texte", () => {
  expect(mailtoHref('a@b.it', 'Ciao & grazie', 'Sì?\n100%')).toBe(
    'mailto:a@b.it?subject=Ciao%20%26%20grazie&body=S%C3%AC%3F%0D%0A100%25',
  )
})

it('laisse de côté un texte vide', () => {
  expect(mailtoHref('a@b.it', 'Ciao')).toBe('mailto:a@b.it?subject=Ciao')
})
