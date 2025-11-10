import { z } from 'zod'

/**
 * Zod validation schemas for Run for Recovery
 */

// Sobriety date must be a valid date string in YYYY-MM-DD format
export const sobrietyDateSchema = z.string().regex(
  /^\d{4}-\d{2}-\d{2}$/,
  'Invalid date format. Use YYYY-MM-DD'
).refine(
  (dateStr) => {
    const date = new Date(dateStr)
    return !isNaN(date.getTime()) && date <= new Date()
  },
  'Date must be valid and not in the future'
)

// Journal entry schema
export const journalEntrySchema = z.object({
  mood: z.string().emoji().optional().or(z.literal('')),
  text: z.string().min(1, 'Journal entry cannot be empty').max(1000, 'Journal entry too long'),
})

export type JournalEntry = z.infer<typeof journalEntrySchema>
