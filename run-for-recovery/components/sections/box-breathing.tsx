'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useEffect, useRef, useState } from 'react'
import { Wind } from 'lucide-react'

const STEPS = [
  { label: 'Inhale', expand: true },
  { label: 'Hold', expand: true },
  { label: 'Exhale', expand: false },
  { label: 'Hold', expand: false },
] as const

export default function BoxBreathing() {
  const [active, setActive] = useState(false)
  const [label, setLabel] = useState('Tap to Start')
  const [expand, setExpand] = useState(false)
  const stepIndex = useRef(0)
  const intervalId = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (!active) {
      if (intervalId.current) {
        clearInterval(intervalId.current)
      }
      setLabel('Tap to Start')
      setExpand(false)
      stepIndex.current = 0
      return
    }

    const step = () => {
      const currentStep = STEPS[stepIndex.current]
      setLabel(currentStep.label)
      setExpand(currentStep.expand)
      stepIndex.current = (stepIndex.current + 1) % STEPS.length
    }

    step()
    intervalId.current = setInterval(step, 4000)

    return () => {
      if (intervalId.current) {
        clearInterval(intervalId.current)
      }
    }
  }, [active])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wind className="h-5 w-5" />
          Box Breathing
        </CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center py-12">
        <div
          onClick={() => setActive((v) => !v)}
          className={`
            flex h-28 w-28 cursor-pointer items-center justify-center
            rounded-full font-bold text-white
            bg-gradient-to-br from-violet-400/70 to-purple-600/80
            backdrop-blur-sm
            border-4
            transition-all duration-[4000ms] ease-in-out
            ring-4 ring-offset-4 ring-offset-background
            ${
              expand
                ? 'scale-150 border-purple-400 shadow-[0_0_50px_rgba(167,139,250,0.7)] ring-purple-300/50'
                : 'scale-90 border-purple-500/50 shadow-md ring-purple-500/15'
            }
          `}
        >
          {label}
        </div>
      </CardContent>
    </Card>
  )
}
