import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Deploy target.
 *
 * Production builds default to the GitHub Pages project path
 * https://mohamed-gaber1.github.io/portfolio-3d/, so every asset, font and the
 * lazily loaded 3D chunk resolve under that subpath.
 *
 * To deploy somewhere else, set the base at build time:
 *   VITE_BASE=/ npm run build                  -> root domain / user pages
 *   VITE_BASE=/some-repo/ npm run build        -> another project path
 *   VITE_BASE=https://example.com/ npm run build
 */
export default defineConfig(({ command }) => ({
  base: command === 'build' ? process.env.VITE_BASE ?? '/portfolio-3d/' : '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('three') || id.includes('@react-three') || id.includes('zustand')) return 'three'
          if (id.includes('react')) return 'react'
          return undefined
        },
      },
    },
  },
}))
