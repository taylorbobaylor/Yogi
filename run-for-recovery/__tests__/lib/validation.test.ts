import { describe, it, expect } from 'vitest'
import { sobrietyDateSchema, journalEntrySchema } from '@/lib/validation'

describe('validation schemas', () => {
  describe('sobrietyDateSchema', () => {
    it('should accept valid date in YYYY-MM-DD format', () => {
      const result = sobrietyDateSchema.safeParse('2024-01-01')
      expect(result.success).toBe(true)
    })

    it('should reject invalid date format', () => {
      const result = sobrietyDateSchema.safeParse('01/01/2024')
      expect(result.success).toBe(false)
    })

    it('should reject invalid date', () => {
      const result = sobrietyDateSchema.safeParse('2024-13-32')
      expect(result.success).toBe(false)
    })

    it('should reject future dates', () => {
      const futureDate = new Date()
      futureDate.setFullYear(futureDate.getFullYear() + 1)
      const dateStr = futureDate.toISOString().split('T')[0]
      const result = sobrietyDateSchema.safeParse(dateStr)
      expect(result.success).toBe(false)
    })

    it('should accept past dates', () => {
      const result = sobrietyDateSchema.safeParse('2020-01-01')
      expect(result.success).toBe(true)
    })
  })

  describe('journalEntrySchema', () => {
    it('should accept valid journal entry with mood', () => {
      const result = journalEntrySchema.safeParse({
        mood: '😀',
        text: 'Today was a good day',
      })
      expect(result.success).toBe(true)
    })

    it('should accept journal entry without mood', () => {
      const result = journalEntrySchema.safeParse({
        mood: '',
        text: 'Today was a good day',
      })
      expect(result.success).toBe(true)
    })

    it('should reject empty text', () => {
      const result = journalEntrySchema.safeParse({
        mood: '😀',
        text: '',
      })
      expect(result.success).toBe(false)
    })

    it('should reject text that is too long', () => {
      const result = journalEntrySchema.safeParse({
        mood: '😀',
        text: 'x'.repeat(1001),
      })
      expect(result.success).toBe(false)
    })
  })
})
