/* "Built Differently" style cards: heading row, then cards that fill with their color on hover.
   Shared by the Academy (Built Differently) and ProFun (Why ProFun) so both look and move the same. */

// Light palette colors take Midnight Blue text on hover; darker ones take white
const LIGHT = ['#15D2A4', '#99CA32', '#FFCA03', '#00AFDC']

export type ValueCard = { title: string; desc: string; color: string }

export default function ValueCards({ eyebrow, title, text, items, inView }: {
  eyebrow: string
  title: string
  text?: string
  items: ValueCard[]
  inView: boolean
}) {
  const n = items.length
  return (
    <>
      <div className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 reveal ${inView ? 'visible' : ''}`}>
        <div>
          <p className="text-[20px] font-semibold text-[#F85707] mb-4">{eyebrow}</p>
          <h3 className="font-serif text-[clamp(32px,3vw,48px)] text-[#1C1C1A] leading-tight tracking-[-0.01em]">{title}</h3>
        </div>
        {text && <p className="max-w-[460px] text-[18px] text-[#6B6B65] leading-relaxed font-light">{text}</p>}
      </div>
      <ul className={`grid grid-cols-1 sm:grid-cols-2 ${n % 3 === 0 ? 'xl:grid-cols-3' : 'xl:grid-cols-4'} gap-4 sm:gap-5`}>
        {items.map((v, i) => (
          <li
            key={v.title + i}
            className={`value-card group relative bg-white p-8 sm:p-9 min-h-[240px] flex flex-col overflow-hidden reveal reveal-delay-${(i % 4) + 1} ${inView ? 'visible' : ''} ${i === n - 1 && n % 2 === 1 ? 'sm:col-span-2 xl:col-span-1' : ''} ${i === n - 1 && n % 4 === 3 && n % 3 !== 0 ? 'xl:col-span-2' : ''}`}
            style={{ ['--brand' as string]: v.color, ['--ink' as string]: LIGHT.includes(v.color) ? '#000050' : '#ffffff' }}
          >
            <span className="value-fill" aria-hidden="true" />
            <span className="value-bar absolute top-0 left-0 right-0 h-1" style={{ background: v.color }} aria-hidden="true" />
            <h4 className="value-title relative font-serif text-[23px] text-[#000050] leading-snug mt-4 mb-3">{v.title}</h4>
            <p className="value-copy relative text-[17px] text-[#6B6B65] leading-relaxed font-light">{v.desc}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
