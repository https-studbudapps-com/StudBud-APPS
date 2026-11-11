import type { MetadataRoute } from 'next'

type ManifestWithEdge = MetadataRoute.Manifest & {
  edge_side_panel?: { preferred_width?: number }
}

export default function manifest(): ManifestWithEdge {
  return {
    edge_side_panel: { preferred_width: 400 },
    name: 'Electrical Kit™',
    short_name: 'Elec Kit',
    description:
      'Study kit for electrical students. © STUDBUD Apps.',
    id: '/EKIT',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    display_override: ['standalone', 'minimal-ui'],
    prefer_related_applications: false,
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
  }
}
