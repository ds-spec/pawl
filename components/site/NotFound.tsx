import { NOT_FOUND } from './content'
import { Footer } from './Footer'
import { Nav } from './Nav'
import { ButtonLink, Frame } from './ui'

export function NotFound() {
  return (
    <>
      <Nav home="/" />
      <Frame>
      <main id="main" className="flex min-h-[70vh] flex-col justify-center px-6 py-24 md:px-12">
        <p className="font-mono text-[13px] text-mut-2">{NOT_FOUND.code}</p>
        <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.04em] text-fg md:text-[56px]">{NOT_FOUND.title}</h1>
        <p className="mt-4 text-[18px] text-mut">{NOT_FOUND.sub}</p>
        <div className="mt-8">
          <ButtonLink href="/" arrow>
            {NOT_FOUND.cta}
          </ButtonLink>
        </div>
      </main>
      <Footer />
      </Frame>
    </>
  )
}
