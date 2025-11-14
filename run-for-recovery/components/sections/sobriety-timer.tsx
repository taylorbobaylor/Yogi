'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useEffect, useMemo, useState } from 'react'
import { getItem, setItem, STORAGE_KEYS } from '@/lib/storage'
import { sobrietyDateSchema } from '@/lib/validation'
import { toast } from 'sonner'
import { Clock, Copy } from 'lucide-react'

export default function SobrietyTimer() {
  const [date, setDate] = useState<string>('')
  const [now, setNow] = useState<number>(Date.now())

  // Load saved date from localStorage
  useEffect(() => {
    const saved = getItem<string>(STORAGE_KEYS.SOBRIETY_DATE, '')
    if (saved) setDate(saved)
  }, [])

  // Save date to localStorage when it changes
  useEffect(() => {
    if (date) {
      const result = sobrietyDateSchema.safeParse(date)
      if (result.success) {
        setItem(STORAGE_KEYS.SOBRIETY_DATE, date)
      }
    }
  }, [date])

  // Update current time every second
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  // Calculate time elapsed
  const elapsed = useMemo(() => {
    if (!date) return null

    const result = sobrietyDateSchema.safeParse(date)
    if (!result.success) return null

    const diff = Math.max(0, now - new Date(date).getTime())
    const days = Math.floor(diff / 86400000)
    const hours = Math.floor((diff / 3600000) % 24)
    const minutes = Math.floor((diff / 60000) % 60)
    const seconds = Math.floor((diff / 1000) % 60)

    return { days, hours, minutes, seconds }
  }, [date, now])

  const copyToClipboard = () => {
    if (!date) {
      toast.error('Please set a sobriety date first')
      return
    }

    const text = `My sobriety date is\n${date}\n\n- Run for Recovery 2025`
    navigator.clipboard.writeText(text).then(() => {
      toast.success('Sobriety date copied to clipboard!')
    }).catch(() => {
      toast.error('Failed to copy to clipboard')
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Sobriety Timer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="mx-auto max-w-xs text-center"
        />

        <div className="grid grid-cols-4 gap-2">
          {['Days', 'Hours', 'Minutes', 'Seconds'].map((label, i) => {
            const value = elapsed ? [elapsed.days, elapsed.hours, elapsed.minutes, elapsed.seconds][i] : 0
            return (
              <div key={label} className="rounded-lg bg-muted p-3 text-center">
                <div className="text-2xl font-bold text-primary">
                  {String(value).padStart(2, '0')}
                </div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            )
          })}
        </div>

        <Button onClick={copyToClipboard} className="w-full flex items-center gap-2">
          <Copy className="h-4 w-4" />
          Copy Sobriety Date
        </Button>
      </CardContent>
    </Card>
  )
}
