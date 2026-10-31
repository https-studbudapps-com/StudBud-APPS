import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Cambrian College: Electrical Engineering ToolKit',
    short_name: 'EE ToolKit',
    description:
      'Study toolkit for Cambrian College Electrical Engineering Technology students.',
    id: '/',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    display_override: ['window-controls-overlay', 'standalone'],
    orientation: 'any',
    categories: ['education', 'utilities', 'productivity'],
    lang: 'en-CA',
    background_color: '#1e2a44',
    theme_color: '#1e2a44',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/app-icon.png', sizes: '1024x1024', type: 'image/png', purpose: 'any' },
    ],
  }
}
