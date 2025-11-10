'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { useMemo, useState } from 'react'

const HABITS = [
  'Pray / Reflect',
  'Call Three Other Alcoholics',
  'Read Daily Reflection',
  'Hit a Meeting',
]

export default function DailyHabits() {
  const [checks, setChecks] = useState<Record<string, boolean>>(
    Object.fromEntries(HABITS.map((h) => [h, false]))
  )

  const allChecked = useMemo(() => HABITS.every((h) => checks[h]), [checks])

  const toggleHabit = (habit: string) => {
    setChecks((prev) => ({ ...prev, [habit]: !prev[habit] }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Habits</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {HABITS.map((habit) => (
            <label key={habit} className="flex items-center gap-3 cursor-pointer">
              <Checkbox
                checked={checks[habit]}
                onCheckedChange={() => toggleHabit(habit)}
              />
              <span className={checks[habit] ? 'line-through opacity-70' : ''}>
                {habit}
              </span>
            </label>
          ))}
        </div>

        <Button
          className={`w-full ${allChecked ? 'bg-blue-500 hover:bg-blue-600' : ''}`}
        >
          {allChecked ? 'Habits Complete! ✓' : 'Complete Habits'}
        </Button>
      </CardContent>
    </Card>
  )
}
