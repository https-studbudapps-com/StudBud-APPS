import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/legal-page'
import { APP_INFO } from '@/lib/app-info'

export const metadata: Metadata = {
  title: `Privacy Policy · ${APP_INFO.name}`,
  description: `How ${APP_INFO.name} by ${APP_INFO.developer} handles your information.`,
}

const sections: LegalSection[] = [
  {
    title: 'What we collect',
    points: [
      `${APP_INFO.name} does not require an account and does not ask for your name, email, phone number or location.`,
      'We do not collect contacts, photos, files, microphone, camera or precise location data.',
      'Anonymous, aggregated usage statistics (such as page views, country and device type) are collected with Vercel Web Analytics. These do not use cookies, are not linked to you, and are not used for tracking or advertising.',
    ],
  },
  {
    title: 'What stays on your device',
    points: [
      'Your settings, such as light or dark mode and header colour, are saved only in your device’s local storage.',
      'Calculator inputs and quiz answers are kept in memory while you use the app and are never sent to us.',
      'Pages are cached on your device so the app keeps working offline.',
    ],
  },
  {
    title: 'Purchases',
    points: [
      'If you buy the app, payment is handled entirely by the store you bought it from (Google Play, Microsoft Store or Apple App Store).',
      'We never see or store your payment card details. The store may share limited order information with us, such as the date and country of purchase, for accounting.',
      'Each store’s own privacy policy covers the information it collects during a purchase.',
    ],
  },
  {
    title: 'Sharing',
    points: [
      'We do not sell, rent or share personal information with anyone.',
      'The app contains no advertising and no third-party ad trackers.',
      'Data sent for analytics is encrypted in transit (HTTPS).',
    ],
  },
  {
    title: 'Deleting your data',
    points: [
      'Because we hold no personal data about you, there is nothing to request deletion of on our side.',
      'To remove everything the app stores on your device, uninstall it or clear the app’s storage in your device or browser settings.',
    ],
  },
  {
    title: 'Children',
    points: [
      'The app is intended for students aged 13 and over and does not knowingly collect personal information from anyone, including children under 13.',
    ],
  },
  {
    title: 'Changes and contact',
    points: [
      'If this policy changes, the updated version will be posted on this page with a new date.',
      <>
        {'Questions can be sent to '}
        {APP_INFO.developer}
        {' through the '}
        <a href="/support" className="font-medium text-primary underline underline-offset-4">
          Support page
        </a>
        {'.'}
      </>,
    ],
  },
]

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sections={sections} />
}
