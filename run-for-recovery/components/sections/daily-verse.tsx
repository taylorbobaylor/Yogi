'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { toast } from 'sonner'

const VERSES = [
  'Philippians 4:13 - I can do all things through Christ.',
  'Psalm 23:1 - The Lord is my shepherd.',
  'Romans 12:2 - Be transformed by the renewing of your mind.',
  'Isaiah 41:10 - Do not fear, for I am with you.',
  'Proverbs 3:5-6 - Trust in the Lord with all your heart.',
  '2 Corinthians 5:17 - Therefore, if anyone is in Christ, he is a new creation.',
]

const pickRandom = () => VERSES[Math.floor(Math.random() * VERSES.length)]

export default function DailyVerse() {
  const [verse, setVerse] = useState<string>(pickRandom())

  const copyVerse = () => {
    const text = `${verse}\n\n- Run for Recovery 2025`
    navigator.clipboard.writeText(text).then(() => {
      toast.success('Verse copied to clipboard!')
    }).catch(() => {
      toast.error('Failed to copy to clipboard')
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bible Verse</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-center text-sm">{verse}</p>
        <div className="flex gap-2">
          <Button onClick={() => setVerse(pickRandom())} className="flex-1">
            Next Verse
          </Button>
          <Button variant="secondary" onClick={copyVerse} className="flex-1">
            Copy Verse
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
