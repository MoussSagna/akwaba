import type { MetaFunction } from 'react-router'

import { Community } from '~/components/home/community'
import { DanceMarquee } from '~/components/home/dance-marquee'
import { Experience } from '~/components/home/experience'
import { Hero } from '~/components/home/hero'
import { LineUpTeaser } from '~/components/home/line-up-teaser'
import { Movement } from '~/components/home/movement'
import { NextEvent } from '~/components/home/next-event'
import { Passes } from '~/components/home/passes'
import { PracticalInfo } from '~/components/home/practical-info'
import { pageMeta } from '~/i18n/page-meta'

export const meta: MetaFunction = ({ location }) =>
  pageMeta('home', location.pathname)

export default function Home() {
  return (
    <>
      <Hero />
      <DanceMarquee />
      <Movement />
      <Experience />
      <LineUpTeaser />
      <NextEvent />
      <Passes />
      <Community />
      <PracticalInfo />
    </>
  )
}
