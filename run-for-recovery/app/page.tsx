import { SiteHeader } from '@/components/header/site-header'
import { SiteFooter } from '@/components/footer/site-footer'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import SobrietyTimer from '@/components/sections/sobriety-timer'
import BoxBreathing from '@/components/sections/box-breathing'
import GratitudeJournal from '@/components/sections/gratitude-journal'
import DailyHabits from '@/components/sections/daily-habits'
import DailyAction from '@/components/sections/daily-action'
import DailyVerse from '@/components/sections/daily-verse'
import Links from '@/components/sections/links'
import { Activity, Heart, Sparkles, Users } from 'lucide-react'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl p-4 pb-8">
        <Tabs defaultValue="track" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-4 bg-muted/50 p-1">
            <TabsTrigger value="track" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              <span className="hidden sm:inline">Track</span>
            </TabsTrigger>
            <TabsTrigger value="practice" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Practice</span>
            </TabsTrigger>
            <TabsTrigger value="inspire" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Inspire</span>
            </TabsTrigger>
            <TabsTrigger value="connect" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Connect</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Track - Timer & Habits */}
          <TabsContent value="track" className="space-y-6">
            <SobrietyTimer />
            <DailyHabits />
          </TabsContent>

          {/* Tab 2: Practice - Breathing & Journal */}
          <TabsContent value="practice" className="space-y-6">
            <BoxBreathing />
            <GratitudeJournal />
          </TabsContent>

          {/* Tab 3: Inspire - Actions & Verses */}
          <TabsContent value="inspire" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <DailyAction />
              <DailyVerse />
            </div>
          </TabsContent>

          {/* Tab 4: Connect - Resources */}
          <TabsContent value="connect" className="space-y-6">
            <Links />
          </TabsContent>
        </Tabs>
      </main>
      <SiteFooter />
    </>
  )
}
