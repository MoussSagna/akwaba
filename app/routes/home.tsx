import type { MetaFunction } from 'react-router'

import { Experience } from '~/components/home/experience'
import { Hero } from '~/components/home/hero'
import { Movement } from '~/components/home/movement'
import { Passes } from '~/components/home/passes'
import { PracticalInfo } from '~/components/home/practical-info'
import { pageMeta } from '~/i18n/page-meta'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('home', location.pathname)

export default function Home() {
  return (
    <>
      <Hero />
      <Movement />
      <Experience />
      <Passes />
      <PracticalInfo />
    </>
  )
}
