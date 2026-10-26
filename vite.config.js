import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const cdnFallbacks = {
  gsap: 'https://esm.sh/gsap@3.12.7',
  'gsap/ScrollTrigger': 'https://esm.sh/gsap@3.12.7/ScrollTrigger',
  lenis: 'https://esm.sh/lenis@1.1.20',
  'lucide-react': 'https://esm.sh/lucide-react@0.468.0?external=react',
}
const unavailable = new Set(Object.keys(cdnFallbacks).filter(name => {
  try { require.resolve(name); return false } catch { return true }
}))

export default defineConfig({
  plugins: [react(), {
    name: 'restricted-network-cdn-fallback',
    enforce: 'pre',
    resolveId(source) {
      if (unavailable.has(source)) return { id: cdnFallbacks[source], external: true }
    },
  }],
})
