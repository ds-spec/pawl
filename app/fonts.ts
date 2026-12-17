import { Geist, Geist_Mono } from 'next/font/google'

/* Geist for everything, Geist Mono as Pawl's second voice: the source references, line numbers and receipts. */
export const sans = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
export const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-gmono', display: 'swap' })
