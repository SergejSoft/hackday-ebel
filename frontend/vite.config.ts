import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Vercel serves from the root domain; GitHub Pages serves under /hackday-ebel/.
const base = process.env.VERCEL ? '/' : '/hackday-ebel/';

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'favicon.ico'],
      manifest: {
        name: 'Ebel Kliniken - Reha Onboarding',
        short_name: 'Ebel Reha',
        description:
          'Ihr persoenlicher Begleiter fuer die Anreise, Orientierung und den Aufenthalt in der Dr. Ebel Fachklinik Moorbad Bad Doberan.',
        theme_color: '#2750DA',
        background_color: '#EFEFFF',
        display: 'standalone',
        orientation: 'portrait',
        start_url: base,
        scope: base,
        lang: 'de',
        icons: [
          {
            src: 'icon.svg',
            sizes: '192x192 512x512 any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: 'icon-maskable.svg',
            sizes: '192x192 512x512 any',
            type: 'image/svg+xml',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.storyblok\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'storyblok-api',
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
        ],
      },
    }),
  ],
  server: {
    port: 8090,
  },
});
