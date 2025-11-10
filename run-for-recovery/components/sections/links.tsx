import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Links() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Meetings & Big Book */}
      <Card>
        <CardHeader>
          <CardTitle>Meetings & Big Book</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="https://share.google/N2GBTcHyAsaMHwJQk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 hover:underline"
              >
                → Online Zoom Meetings
              </Link>
            </li>
            <li>
              <Link
                href="https://www.aa.org/pages/en_US/meeting-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 hover:underline"
              >
                → In-Person Meetings
              </Link>
            </li>
            <li>
              <Link
                href="https://share.google/JYTyAAInrrq5kVxbm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 hover:underline"
              >
                → Digital Big Book
              </Link>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Trails */}
      <Card>
        <CardHeader>
          <CardTitle>Explore Trails</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-3 text-sm">
            Find peace and connection in nature
          </p>
          <Button asChild className="w-full">
            <Link
              href="https://www.alltrails.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit AllTrails
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* WhatsApp Community */}
      <Card>
        <CardHeader>
          <CardTitle>Join Our WhatsApp Community</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-3 text-sm">
            Connect with others in recovery, share your journey, and find support anytime.
          </p>
          <Button asChild className="w-full bg-[#25D366] hover:bg-[#25D366]/90">
            <Link
              href="https://chat.whatsapp.com/C618xzdKzG7F6b1WiAvf0u"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Community
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Support */}
      <Card>
        <CardHeader>
          <CardTitle>Support</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-3 text-sm">
            Your support helps keep this tool running and available for everyone in recovery.
          </p>
          <Button asChild className="w-full" variant="secondary">
            <Link
              href="https://venmo.com/u/Corey-Gay-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              Donate via Venmo
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
