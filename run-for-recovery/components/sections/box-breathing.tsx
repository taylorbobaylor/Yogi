'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useEffect, useRef, useState } from 'react'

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
        <CardTitle>Box Breathing</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center py-6">
        <div
          onClick={() => setActive((v) => !v)}
          className={`flex h-32 w-32 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-orange-500 font-bold text-white shadow-lg transition-all duration-[4000ms] ease-in-out ${
            expand ? 'scale-125 shadow-2xl' : 'scale-100'
          }`}
        >
          {label}
        </div>
      </CardContent>
    </Card>
  )
}
