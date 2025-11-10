'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useEffect, useState } from 'react'
import { getItem, setItem, STORAGE_KEYS } from '@/lib/storage'
import { toast } from 'sonner'
import { Heart, Save, Copy, Trash2 } from 'lucide-react'

type Entry = { mood: string; text: string }

const MOODS = ['😀', '😔', '😡', '😢', '😌', '😱', '😇']

export default function GratitudeJournal() {
  const [mood, setMood] = useState<string>('')
  const [text, setText] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])

  // Load entries from localStorage
  useEffect(() => {
    const saved = getItem<Entry[]>(STORAGE_KEYS.JOURNALS, [])
    setEntries(saved)
  }, [])

  // Save entries to localStorage when they change
  useEffect(() => {
    setItem(STORAGE_KEYS.JOURNALS, entries)
  }, [entries])

  const saveEntry = () => {
    const trimmedText = text.trim()
    if (!trimmedText) {
      toast.error('Please write something first')
      return
    }

    setEntries((prev) => [...prev, { mood, text: trimmedText }])
    setText('')
    setMood('')
    toast.success('Journal entry saved!')
  }

  const copyLastEntry = () => {
    if (entries.length === 0) {
      toast.error('No journal entries to copy')
      return
    }

    const last = entries[entries.length - 1]
    const text = `Last journal entry:\n${last.mood} ${last.text}\n\n- Run for Recovery 2025`

    navigator.clipboard.writeText(text).then(() => {
      toast.success('Last entry copied to clipboard!')
    }).catch(() => {
      toast.error('Failed to copy to clipboard')
    })
  }

  const clearAllEntries = () => {
    if (confirm('Are you sure you want to clear all journal entries?')) {
      setEntries([])
      toast.success('All entries cleared')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5" />
          Gratitude List
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Mood Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {MOODS.map((m) => (
            <button
              key={m}
              onClick={() => setMood((cur) => (cur === m ? '' : m))}
              className={`rounded-full px-3 py-1 text-xl transition ${
                mood === m ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Textarea */}
        <Textarea
          placeholder="Write your thoughts..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-28 text-center"
        />

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <Button onClick={saveEntry} className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            Save Entry
          </Button>
          <Button variant="secondary" onClick={copyLastEntry} className="flex items-center gap-2">
            <Copy className="h-4 w-4" />
            Copy Last Entry
          </Button>
          <Button variant="destructive" onClick={clearAllEntries} className="flex items-center gap-2">
            <Trash2 className="h-4 w-4" />
            Clear All
          </Button>
        </div>

        {/* Entries List */}
        <div className="max-h-44 space-y-2 overflow-y-auto">
          {entries.map((entry, i) => (
            <div key={i} className="rounded-md bg-muted p-3 text-center text-sm">
              <span className="mr-2 text-lg">{entry.mood}</span>
              {entry.text}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
