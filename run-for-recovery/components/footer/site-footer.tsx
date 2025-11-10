import Link from 'next/link'
import { Instagram, Phone } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t bg-muted/40 p-6 text-center">
      <p className="text-sm">
        Designed by Corey © RunForRecovery Productions
      </p>
      <p className="mt-2 flex items-center justify-center gap-2 text-sm">
        <span>Follow us:</span>
        <Link
          href="https://www.instagram.com/reverserunners"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
        >
          <Instagram className="h-4 w-4" />
          @reverserunners
        </Link>
      </p>
      <p className="mt-2 flex items-center justify-center gap-2 text-sm font-semibold">
        <Phone className="h-4 w-4 text-primary" />
        <span>Suicide & Support Hotline:</span>
        <span className="text-primary">1-800-273-8255</span>
      </p>
    </footer>
  )
}
