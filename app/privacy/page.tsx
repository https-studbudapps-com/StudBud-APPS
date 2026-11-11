import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy · Electrical Kit™',
  description: 'How Electrical Kit™ by STUDBUD Apps handles your information.',
}

const UPDATED = 'November 11, 2026'

const sections: { title: string; points: string[] }[] = [
  {
    title: 'What we collect',
    points: [
      'Electrical Kit™ does not require an account and does not ask for your name, email, phone number or location.',
      'We do not collect contacts, photos, files, microphone, camera or precise location data.',
      'Anonymous, aggregated usage statistics (such as page views and device type) are collected with Vercel Web Analytics. These do not use cookies and cannot identify you.',
    ],
  },
  {
    title: 'What stays on your device',
    points: [
      'Your settings, such as light or dark mode and header colour, are saved only in your device’s local storage.',
      'Calculator inputs and quiz answers are kept in memory while you use the app and are never sent to us.',
      'Pages are cached on your device so the app keeps working offline. Clearing the app’s storage removes this data.',
    ],
  },
  {
    title: 'Sharing',
    points: [
      'We do not sell, rent or share personal information with anyone.',
      'The app contains no advertising and no third-party ad trackers.',
    ],
  },
  {
    title: 'Children',
    points: [
      'The app is intended for students and does not knowingly collect personal information from anyone, including children under 13.',
    ],
  },
  {
    title: 'Changes and contact',
    points: [
      'If this policy changes, the updated version will be posted on this page with a new date.',
      'Questions can be sent to STUDBUD Apps using the developer contact email shown on the Google Play listing.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 px-4 py-10 md:px-6">
      <header className="flex flex-col gap-2">
        <Link href="/" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          {'← Back to Electrical Kit™'}
        </Link>
        <h1 className="text-balance text-3xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">
          {`Electrical Kit™ by STUDBUD Apps · Last updated ${UPDATED}`}
        </p>
      </header>

      {sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">{section.title}</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed">
            {section.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}

      <p className="border-t pt-6 text-xs text-muted-foreground">
        {`© ${new Date().getFullYear()} STUDBUD Apps. All rights reserved.`}
      </p>
    </main>
  )
}
