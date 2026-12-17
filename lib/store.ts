import { fileStore } from './waitlist'

/* The store the waitlist route uses. The Cloudflare build replaces this file with the D1 store (vite.config.ts). */
export const store = fileStore
