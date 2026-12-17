import type { Metadata } from 'next'
import { FAQS, LEGAL, META, NOT_FOUND, PLANS, PRODUCT } from './content'

/* Page metadata, built from content.ts. The layout's has no canonical address on purpose; each page sets its own. */
const card = (path: string, title: string, description: string): Metadata => ({
  alternates: { canonical: path },
  openGraph: { type: 'website', url: path, siteName: META.siteName, title, description, locale: 'en_US' },
  twitter: { card: 'summary_large_image', site: META.twitter, creator: META.twitter, title, description },
})

export const metadata: Metadata = {
  metadataBase: new URL(META.url),
  title: { default: META.title, template: `%s | ${META.siteName}` },
  description: META.description,
  applicationName: META.siteName,
  keywords: META.keywords,
  openGraph: { type: 'website', siteName: META.siteName, title: META.title, description: META.description, locale: 'en_US' },
  twitter: { card: 'summary_large_image', site: META.twitter, creator: META.twitter, title: META.title, description: META.description },
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }] },
}

export const homeMetadata: Metadata = card('/', META.title, META.description)
export const privacyMetadata: Metadata = { title: LEGAL.privacy.title, description: LEGAL.privacy.sub, ...card('/privacy', `${LEGAL.privacy.title} | ${PRODUCT}`, LEGAL.privacy.sub) }
export const termsMetadata: Metadata = { title: LEGAL.terms.title, description: LEGAL.terms.sub, ...card('/terms', `${LEGAL.terms.title} | ${PRODUCT}`, LEGAL.terms.sub) }
export const notFoundMetadata: Metadata = { title: 'Page not found', description: NOT_FOUND.sub, robots: { index: false } }

/* Structured data for search engines: the product with its plans, the company, and the questions. */
export const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${META.url}/#org`, name: PRODUCT, url: META.url, logo: `${META.url}/icon.svg` },
    {
      '@type': 'SoftwareApplication',
      name: PRODUCT,
      description: META.description,
      url: META.url,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      publisher: { '@id': `${META.url}/#org` },
      offers: PLANS.map((p) => ({ '@type': 'Offer', name: p.name, price: p.amt, priceCurrency: 'USD', description: `${p.rule}, ${p.per}` })),
    },
    { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
}
