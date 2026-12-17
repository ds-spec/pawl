import { Closing } from '@/components/site/Closing'
import { FAQ } from '@/components/site/FAQ'
import { Footer } from '@/components/site/Footer'
import { JSON_LD } from '@/components/site/meta'
import { Nav } from '@/components/site/Nav'
import { Pricing } from '@/components/site/Pricing'
import { Reveal } from '@/components/site/Reveal'
import { Setup } from '@/components/site/Setup'
import { Story } from '@/components/site/Story'
import { Waitlist } from '@/components/site/Waitlist'
import { Works } from '@/components/site/Works'
import { Column, Row } from '@/components/site/blueprint'
import { Sections } from '@/components/site/Sections'
import { Api } from '@/components/site/Api'
export { homeMetadata as metadata } from '@/components/site/meta'

/* One column drawn like a spec sheet, artwork dithered in code that rises on hover, light two-tone headings,
   orange only for citations, and a different idea in every section. See DESIGN.md. */
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, '\\u003c') }} />
      <Nav />
      <main id="main" className="overflow-x-clip">
        <Column>
          <Story />
          <Sections />
          <Works />
          <Setup />
          <Api />
          <Row id="pricing" tag="Pricing" n={9} label="Pricing">
            <Pricing />
          </Row>
          <Row id="waitlist" tag="Waitlist" n={10} label="Waitlist">
            <Waitlist />
          </Row>
          <Row id="faq" tag="Questions" n={11} label="Questions">
            <FAQ />
          </Row>
          <Row>
            <Closing />
          </Row>
          <Row hatch={false}>
            <Footer />
          </Row>
        </Column>
      </main>
      <Reveal />
    </>
  )
}
