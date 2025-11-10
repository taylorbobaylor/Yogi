'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState, useEffect } from 'react'

const ACTIONS = [
  'Take a mindful walk outdoors',
  'Write down 3 things you are grateful for',
  'Call or text someone in recovery',
  'Spend 10 minutes in quiet meditation',
  'Read a page from the Big Book',
  'Help a newcomer or friend in need',
  'Do a short workout or stretch',
  'Journal your feelings for 5 minutes',
  'Practice deep breathing before bed',
  'Share one positive thought today',
]

const pickRandom = () => ACTIONS[Math.floor(Math.random() * ACTIONS.length)]

export default function DailyAction() {
  const [mounted, setMounted] = useState(false)
  const [action, setAction] = useState<string>(ACTIONS[0])

  useEffect(() => {
    // Use requestAnimationFrame to defer the state updates until after hydration
    const frame = requestAnimationFrame(() => {
      setMounted(true)
      setAction(pickRandom())
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const buttonStyles = {
    opacity: mounted ? 1 : 0,
    transition: 'opacity 0.2s'
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Action</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-center text-sm">{action}</p>
        <Button 
          onClick={() => setAction(pickRandom())} 
          className="w-full"
          style={buttonStyles}
          disabled={!mounted}
        >
          Generate New Action
        </Button>
      </CardContent>
    </Card>
  )
}
