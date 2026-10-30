import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'EET Toolkit | Cambrian College',
    short_name: 'EET Toolkit',
    description:
      'Study toolkit for Cambrian College Electrical Engineering Technology students.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#1e2a44',
    theme_color: '#1e2a44',
    icons: [
      { src: '/app-icon.png', sizes: '1024x1024', type: 'image/png', purpose: 'any' },
      { src: '/app-icon.png', sizes: '1024x1024', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
