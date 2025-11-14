'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { useMemo, useState } from 'react'
import { CheckCircle2, Sparkles, Phone, BookOpen, Users, Check, ExternalLink } from 'lucide-react'
import Link from 'next/link'

const HABITS = [
  { text: 'Pray / Reflect', icon: Sparkles },
  { text: 'Call Three Other Alcoholics', icon: Phone },
  { text: 'Read Daily Reflection', icon: BookOpen },
  { text: 'Hit a Meeting', icon: Users },
]

export default function DailyHabits() {
  const [checks, setChecks] = useState<Record<string, boolean>>(
    Object.fromEntries(HABITS.map((h) => [h.text, false]))
  )

  const allChecked = useMemo(() => HABITS.every((h) => checks[h.text]), [checks])

  const toggleHabit = (habit: string) => {
    setChecks((prev) => ({ ...prev, [habit]: !prev[habit] }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5" />
          Daily Habits
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {HABITS.map((habit) => {
            const Icon = habit.icon
            return (
              <label key={habit.text} className="flex items-center gap-3 cursor-pointer">
                <Checkbox
                  checked={checks[habit.text]}
                  onCheckedChange={() => toggleHabit(habit.text)}
                />
                <Icon className="h-4 w-4 text-muted-foreground" />
                {habit.text === 'Read Daily Reflection' ? (
                  <Link
                    href="https://www.aa.org/daily-reflections"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    {habit.text}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                ) : (
                  <span className={checks[habit.text] ? 'line-through opacity-70' : ''}>
                    {habit.text}
                  </span>
                )}
              </label>
            )
          })}
        </div>

        <Button
          className={`w-full flex items-center gap-2 ${allChecked ? 'bg-blue-500 hover:bg-blue-600' : ''}`}
        >
          {allChecked && <Check className="h-4 w-4" />}
          {allChecked ? 'Habits Complete!' : 'Complete Habits'}
        </Button>
      </CardContent>
    </Card>
  )
}
