import type { MetadataRoute } from 'next'
import { getAndroidPackageName } from '@/lib/store-links'

type RelatedApplication = { platform: string; url: string; id?: string }

type ManifestWithEdge = Omit<MetadataRoute.Manifest, 'related_applications'> & {
  edge_side_panel?: { preferred_width?: number }
  related_applications: RelatedApplication[]
}

function relatedApplications(): RelatedApplication[] {
  const apps: RelatedApplication[] = []

  const androidPackage = getAndroidPackageName()
  if (androidPackage) {
    apps.push({
      platform: 'play',
      url: `https://play.google.com/store/apps/details?id=${encodeURIComponent(androidPackage)}`,
      id: androidPackage,
    })
  }

  const microsoftUrl = process.env.MICROSOFT_STORE_URL?.trim()
  if (microsoftUrl && /^https:\/\//.test(microsoftUrl)) {
    const productId = microsoftUrl.match(/\/detail\/(?:[^/]+\/)?([a-z0-9]{12})(?:[/?#]|$)/i)?.[1]
    apps.push({ platform: 'windows', url: microsoftUrl, ...(productId ? { id: productId } : {}) })
  }

  return apps
}

// Permanent app identity. Browsers, Google Play (TWA) and the Microsoft Store
// key existing installs to this value; changing it orphans every installed copy.
const APP_ID = '/EKIT' as const

export default function manifest(): ManifestWithEdge {
  return {
    edge_side_panel: { preferred_width: 400 },
    name: 'Electrical Kit™',
    short_name: 'Elec Kit',
    description:
      'Study kit for electrical students. © STUDBUD Apps.',
    id: APP_ID,
    start_url: '/app',
    scope: '/',
    display: 'standalone',
    display_override: ['standalone', 'minimal-ui'],
    prefer_related_applications: false,
    related_applications: relatedApplications(),
    dir: 'ltr',
    orientation: 'any',
    categories: ['education', 'utilities', 'productivity'],
    lang: 'en-CA',
    background_color: '#1e2a44',
    theme_color: '#1e2a44',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/app-icon.png', sizes: '1024x1024', type: 'image/png', purpose: 'any' },
    ],
    screenshots: [
      {
        src: '/screenshots/ohms-law.jpg',
        sizes: '1280x991',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: "Ohm's Law solver with all 12 formulas, dark mode",
      },
      {
        src: '/screenshots/electrical-math.jpg',
        sizes: '1280x991',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: 'Scientific calculator with electrical examples',
      },
      {
        src: '/screenshots/schematic-symbols.jpg',
        sizes: '1275x994',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: 'Searchable schematic symbol reference',
      },
      {
        src: '/screenshots/electrical-safety.jpg',
        sizes: '1278x985',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: 'Electrical safety key points from the IHSA manual',
      },
      {
        src: '/screenshots/settings.jpg',
        sizes: '1278x989',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: 'Settings for appearance and header colour',
      },
    ],
  }
}
