import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Daddy Milk - The Smoothest Memecoin',
    short_name: 'Daddy Milk',
    description: 'Join the Daddy Milk revolution! The creamiest cryptocurrency with 0% tax, locked liquidity, and 69K+ holders.',
    start_url: '/',
    display: 'standalone',
    background_color: '#581c87',
    theme_color: '#581c87',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    categories: ['finance', 'cryptocurrency'],
    orientation: 'portrait-primary',
    lang: 'en-US',
  };
}
