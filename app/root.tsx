import type { ReactNode } from 'react'
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from 'react-router'

import './app.css'
import { Intro, introScript } from './components/motion/intro'
import { localeFromPath } from './i18n/paths'

export function Layout({ children }: { children: ReactNode }) {
  // introScript pose un attribut sur <html> avant l'hydratation.
  return (
    <html
      lang={localeFromPath(useLocation().pathname)}
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#38132c" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="preload" as="image" href="/images/logo-light.webp" />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return (
    <>
      <Intro />
      <Outlet />
    </>
  )
}

// Affiché le temps du chargement sur une adresse qui n'a pas de page générée.
export function HydrateFallback() {
  return null
}
