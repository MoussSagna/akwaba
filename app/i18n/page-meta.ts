import { messages } from './messages'
import { localeFromPath, type Page } from './paths'

export function pageMeta(page: Page, pathname: string) {
  const { title, description } = messages[localeFromPath(pathname)].meta[page]
  return [{ title }, { name: 'description', content: description }]
}
