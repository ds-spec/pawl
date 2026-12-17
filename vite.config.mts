import { defineConfig } from 'vite'
import vinext from 'vinext'
import { staticAssetsAdapter } from '@vinext/cloudflare/cache/static-assets-adapter'
import { cloudflare } from '@cloudflare/vite-plugin'

/* The Cloudflare build (npm run deploy). `next dev` keeps the waitlist in a JSON file; on Workers the disk doesn't
   last, so this swaps lib/store.ts for the D1 store. */
const d1Store = {
  name: 'pawl:d1-store',
  enforce: 'pre' as const,
  load(id: string) {
    if (id.split('?')[0].endsWith('/lib/store.ts')) return "export { d1Store as store } from './waitlist-d1'"
  },
}

export default defineConfig({
  build: { sourcemap: false },
  plugins: [
    d1Store,
    vinext({ prerender: true, cache: { cdn: staticAssetsAdapter() } }),
    cloudflare({ viteEnvironment: { name: 'rsc', childEnvironments: ['ssr'] } }),
  ],
})
