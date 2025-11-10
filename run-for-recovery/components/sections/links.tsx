import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { MapPin, Video, FileText, Footprints, ExternalLink, MessageCircle, Users, Heart, Gift } from 'lucide-react'

export default function Links() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Meetings & Big Book */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Meetings & Big Book
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="https://share.google/N2GBTcHyAsaMHwJQk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:underline"
              >
                <Video className="h-4 w-4" />
                Online Zoom Meetings
              </Link>
            </li>
            <li>
              <Link
                href="https://www.aa.org/pages/en_US/meeting-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:underline"
              >
                <MapPin className="h-4 w-4" />
                In-Person Meetings
              </Link>
            </li>
            <li>
              <Link
                href="https://share.google/JYTyAAInrrq5kVxbm"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:underline"
              >
                <FileText className="h-4 w-4" />
                Digital Big Book
              </Link>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Trails */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Footprints className="h-5 w-5" />
            Explore Trails
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-3 text-sm">
            Find peace and connection in nature
          </p>
          <Button asChild className="w-full flex items-center gap-2">
            <Link
              href="https://www.alltrails.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4" />
              Visit AllTrails
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* WhatsApp Community */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Join Our WhatsApp Community
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-3 text-sm">
            Connect with others in recovery, share your journey, and find support anytime.
          </p>
          <Button asChild className="w-full bg-[#25D366] hover:bg-[#25D366]/90 flex items-center gap-2">
            <Link
              href="https://chat.whatsapp.com/C618xzdKzG7F6b1WiAvf0u"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Users className="h-4 w-4" />
              Join Community
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Support */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Support
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-3 text-sm">
            Your support helps keep this tool running and available for everyone in recovery.
          </p>
          <Button asChild className="w-full flex items-center gap-2" variant="secondary">
            <Link
              href="https://venmo.com/u/Corey-Gay-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Gift className="h-4 w-4" />
              Donate via Venmo
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
