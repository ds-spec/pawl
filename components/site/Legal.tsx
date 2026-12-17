import { LEGAL, type LegalDoc } from './content'
import { Footer } from './Footer'
import { Nav } from './Nav'
import { Frame } from './ui'

/* The privacy policy and the terms: the same bar and footer, one column of numbered sections. */
function Doc({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <Nav home="/" />
      <Frame>
      <main id="main" className="px-6 pb-24 pt-16 md:px-12 md:pt-24">
        <div className="max-w-[680px]">
          <p className="font-mono text-[12.5px] text-mut-2">{doc.updated}</p>
          <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.04em] text-fg md:text-[56px]">{doc.title}</h1>
          <p className="mt-5 text-[18px] leading-[1.6] text-mut">{doc.sub}</p>
          <ol className="mt-14 border-t border-hair">
            {doc.sections.map((s, i) => (
              <li key={s.heading} className="grid gap-2 border-b border-hair py-8 sm:grid-cols-[48px_minmax(0,1fr)]">
                <span className="font-mono text-[13px] text-mut-2 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="text-[17px] tracking-[-0.015em] text-fg">{s.heading}</h2>
                  {s.body.map((p) => (
                    <p key={p} className="mt-3 text-[15px] leading-[1.7] text-mut">
                      {p}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[15px] text-mut">
            {doc.contact[0]}{' '}
            <a href={`mailto:${doc.contact[1]}`} className="text-fg underline decoration-hair-2 underline-offset-4 hover:decoration-fg">
              {doc.contact[1]}
            </a>
          </p>
        </div>
      </main>
      <Footer />
      </Frame>
    </>
  )
}

export const Privacy = () => <Doc doc={LEGAL.privacy} />
export const Terms = () => <Doc doc={LEGAL.terms} />
