import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t bg-muted/40 p-6 text-center">
      <p className="text-sm">
        Designed by Corey © RunForRecovery Productions
      </p>
      <p className="mt-2 text-sm">
        Follow us:{' '}
        <Link
          href="https://www.instagram.com/reverserunners"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-orange-500 hover:underline"
        >
          @reverserunners
        </Link>
      </p>
      <p className="mt-2 text-sm font-semibold">
        Suicide & Support Hotline: <span className="text-orange-500">1-800-273-8255</span>
      </p>
    </footer>
  )
}
