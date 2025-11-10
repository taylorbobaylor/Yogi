import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DailyHabits from '@/components/sections/daily-habits'

describe('DailyHabits', () => {
  it('should render all habits', () => {
    render(<DailyHabits />)

    expect(screen.getByText('Pray / Reflect')).toBeInTheDocument()
    expect(screen.getByText('Call Three Other Alcoholics')).toBeInTheDocument()
    expect(screen.getByText('Read Daily Reflection')).toBeInTheDocument()
    expect(screen.getByText('Hit a Meeting')).toBeInTheDocument()
  })

  it('should show completion message when all habits are checked', async () => {
    const user = userEvent.setup()
    render(<DailyHabits />)

    const checkboxes = screen.getAllByRole('checkbox')

    // Initially should not show complete message
    expect(screen.getByText('Complete Habits')).toBeInTheDocument()

    // Check all checkboxes
    for (const checkbox of checkboxes) {
      await user.click(checkbox)
    }

    // Should now show completion message
    expect(screen.getByText(/Habits Complete/i)).toBeInTheDocument()
  })

  it('should toggle checkboxes on click', async () => {
    const user = userEvent.setup()
    render(<DailyHabits />)

    const checkbox = screen.getAllByRole('checkbox')[0]

    expect(checkbox).not.toBeChecked()
    await user.click(checkbox)
    expect(checkbox).toBeChecked()
    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })
})
