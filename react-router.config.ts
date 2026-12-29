import type { Config } from '@react-router/dev/config'

import { allPaths } from './app/i18n/paths'

export default {
  // Pas de serveur : chaque page est générée en HTML au build.
  ssr: false,
  prerender: allPaths(),
} satisfies Config
