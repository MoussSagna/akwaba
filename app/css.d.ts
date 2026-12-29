import 'react'

declare module 'react' {
  interface CSSProperties {
    /** Rang dans une animation en cascade, voir animations.css */
    '--step'?: number
  }
}
