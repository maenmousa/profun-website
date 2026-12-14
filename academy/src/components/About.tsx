import type React from 'react'
import { useInView } from '../hooks/useInView'
import { COPY as P } from '../copy'
import { VALUES } from '../data'
import ValueCards from '../../../shared/ValueCards'
import { usePageHeading } from '../lib/heading'



export default function About() {
  const PageH = usePageHeading()
  const { ref, inView } = useInView()
  const { ref: ref2, inView: inView2 } = useInView()

  return (
    <section id="about" className="bg-[#F2F1EF] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 px-6 sm:px-12">
      <div className="max-w-[1920px] mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          {/* Text column */}
          <div className={`lg:col-span-5 reveal ${inView ? 'visible' : ''}`}>
            <p className="text-[20px] font-semibold text-[#F85707] mb-4">{P.about.intro_eyebrow}</p>
            <PageH className="font-serif text-balance text-[clamp(38px,4vw,60px)] text-[#000050] leading-[1.1] mb-8 tracking-[-0.01em]">
              {P.about.intro_title.split('\n').map((l, i) => <span key={i}>{i > 0 && <br className="hidden lg:block" />}{i > 0 ? ' ' : ''}{l}</span>)}
            </PageH>
            <p className="text-[20px] text-[#6B6B65] leading-relaxed font-light mb-6">
              {P.about.intro_text1}
            </p>
            <p className="text-[20px] text-[#6B6B65] leading-relaxed font-light mb-12">
              {P.about.intro_text2}
            </p>
            <a
              href="#services"
              className="inline-flex items-center gap-3 text-[17px] font-medium text-[#1C1C1A] hover:text-[#F85707] hover:gap-5 transition-all duration-300"
            >
              {P.about.intro_link}
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Image column */}
          <div className={`lg:col-span-7 relative reveal reveal-delay-2 ${inView ? 'visible' : ''}`}>
            <div className={`aspect-[4/3] overflow-hidden bg-[#1C1C1A] img-reveal ${inView ? 'visible' : ''}`}>
              <img
                src={P.about.intro_image}
                style={{ objectPosition: '50% 30%' }}
                alt="A trainer coaching ride operators at a control panel, with a coaster outside"
                className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 flex items-start justify-between">
              <p className="text-[15px] text-[#6B6B65] font-light">{P.about.intro_caption}</p>
            </div>
          </div>
        </div>

        {/* Values row */}
        <div
          ref={ref2 as React.RefObject<HTMLDivElement>}
          className="mt-24 pt-16 border-t border-[#E2E0DB]"
        >
          <ValueCards eyebrow={P.about.values_eyebrow} title={P.about.values_title} text={P.about.values_text} items={VALUES} inView={inView2} />
        </div>
      </div>
    </section>
  )
}
