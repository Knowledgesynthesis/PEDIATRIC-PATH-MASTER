import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

/**
 * Emits /sw.js with a precache list of every built file and a content hash as
 * its version. A new deploy therefore always ships a byte-different worker,
 * which makes browsers install it and drop the previous cache.
 */
function serviceWorker(): Plugin {
  return {
    name: 'ppm:service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const built = Object.keys(bundle)
        .filter((file) => !file.endsWith('.map') && file !== 'index.html')
        // only the font subsets this English content needs (Latin + Greek letters like β/α)
        .filter((file) => !/inter-(cyrillic|cyrillic-ext|greek-ext|vietnamese)-/.test(file))
        .sort()
      const publicFiles = [
        '/manifest.webmanifest',
        '/favicon.svg',
        '/icons/icon-192.png',
        '/icons/icon-512.png',
        '/icons/maskable-512.png',
        '/icons/apple-touch-icon.png',
      ]
      const precache = ['/', ...built.map((file) => `/${file}`), ...publicFiles]
      const version = createHash('sha256').update(precache.join('|')).digest('hex').slice(0, 12)
      const template = readFileSync(new URL('./scripts/sw-template.js', import.meta.url), 'utf8')
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: template
          .replace('__VERSION__', version)
          .replace('__PRECACHE__', JSON.stringify(precache)),
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), serviceWorker()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
})
