'use client'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/lib/contexts/theme-context'
import { Moon, Sun } from 'lucide-react'

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="flex items-center justify-between border-b p-4 md:p-6">
      <div>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">
          Run for Recovery
        </h1>
        <p className="text-sm text-muted-foreground">
          One Day at a Time Pocket Tool
        </p>
      </div>
      <Button onClick={toggleTheme} variant="outline" size="icon">
        {theme === 'light' ? (
          <Moon className="h-5 w-5" />
        ) : (
          <Sun className="h-5 w-5" />
        )}
        <span className="sr-only">Toggle theme</span>
      </Button>
    </header>
  )
}
