import './globals.css'
import { mono, sans } from './fonts'
import { THEME_SCRIPT } from '@/components/site/theme'
export { metadata } from '@/components/site/meta'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
