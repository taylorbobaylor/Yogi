import { SiteHeader } from '@/components/header/site-header'
import { SiteFooter } from '@/components/footer/site-footer'
import SobrietyTimer from '@/components/sections/sobriety-timer'
import BoxBreathing from '@/components/sections/box-breathing'
import GratitudeJournal from '@/components/sections/gratitude-journal'
import DailyHabits from '@/components/sections/daily-habits'
import DailyAction from '@/components/sections/daily-action'
import DailyVerse from '@/components/sections/daily-verse'
import Links from '@/components/sections/links'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl gap-4 p-4 md:grid-cols-2">
        <div className="space-y-4">
          <SobrietyTimer />
          <BoxBreathing />
          <GratitudeJournal />
        </div>
        <div className="space-y-4">
          <DailyHabits />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <DailyAction />
            <DailyVerse />
          </div>
          <Links />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
