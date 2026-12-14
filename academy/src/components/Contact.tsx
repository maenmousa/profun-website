import { useState } from 'react'
import { COPY as P } from '../copy'
import { sendMessage } from '../../../shared/form'
import { usePageHeading } from '../lib/heading'

// Country codes for the phone field (Saudi Arabia first)
const COUNTRY_CODES: [string, string][] = [
  ['+966', 'SA'], ['+971', 'AE'], ['+973', 'BH'], ['+974', 'QA'], ['+965', 'KW'], ['+968', 'OM'], ['+962', 'JO'], ['+20', 'EG'],
  ['+961', 'LB'], ['+212', 'MA'], ['+90', 'TR'], ['+1', 'US'], ['+1', 'CA'], ['+44', 'GB'], ['+33', 'FR'], ['+49', 'DE'], ['+39', 'IT'],
  ['+34', 'ES'], ['+31', 'NL'], ['+41', 'CH'], ['+61', 'AU'], ['+64', 'NZ'], ['+91', 'IN'], ['+92', 'PK'], ['+63', 'PH'], ['+60', 'MY'],
  ['+65', 'SG'], ['+66', 'TH'], ['+86', 'CN'], ['+852', 'HK'], ['+81', 'JP'], ['+82', 'KR'], ['+27', 'ZA'], ['+234', 'NG'], ['+254', 'KE'], ['+55', 'BR'], ['+52', 'MX'],
]

export default function Contact() {
  const PageH = usePageHeading()
  const [form, setForm] = useState({ name: '', organization: '', email: '', code: '+966', phone: '', message: '' })
  const [sent, setSent] = useState<false | 'sent' | 'mail'>(false)
  const [sending, setSending] = useState(false)

  // Posts to the form address set in the dashboard; without one, opens the visitor's email app
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    const r = await sendMessage(form, P.contact.form_endpoint, P.contact.email_text, 'Academy')
    setSending(false)
    if (r !== 'error') setSent(r)
  }

  return (
    <section id="contact" className="bg-[#F9F8F6] py-16 sm:py-20 lg:py-24 px-6 sm:px-12">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left */}
          <div className="lg:col-span-5 lg:pr-8">
            <p className="text-[20px] font-semibold text-[#F85707] mb-4">{P.contact.head_eyebrow}</p>
            <PageH className="font-serif text-balance text-[clamp(38px,4vw,60px)] text-[#000050] leading-[1.1] mb-8 tracking-[-0.01em]">
              {P.contact.head_title.split('\n').map((l, i) => <span key={i}>{i > 0 && <br className="hidden sm:block" />}{i > 0 ? ' ' : ''}{l}</span>)}
            </PageH>
            <p className="text-[20px] text-[#6B6B65] leading-relaxed font-light lg:mb-12">
              {P.contact.head_text}
            </p>

            <div className="hidden lg:block border-t border-[#E2E0DB] divide-y divide-[#E2E0DB]">
              <div className="py-5">
                <p className="text-[15px] font-medium text-[#000050] mb-1.5">Location</p>
                <p className="text-[18px] text-[#1C1C1A] font-light leading-relaxed">
                  {P.contact.location_text}
                </p>
              </div>
              <div className="py-5">
                <p className="text-[15px] font-medium text-[#000050] mb-1.5">Get in touch</p>
                <a href={`mailto:${P.contact.email_text}`} className="text-[18px] text-[#F85707] hover:text-[#D94A05] transition-colors">
                  {P.contact.email_text}
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 lg:col-start-6">
            {sent ? (
              <div className="relative bg-white border border-[#E2E0DB] p-6 sm:p-10 lg:p-12 flex flex-col items-start justify-center min-h-[420px]">
                <h3 className="font-serif text-[36px] text-[#000050] mb-4">{sent === 'sent' ? P.contact.done_title : P.contact.sent_title}</h3>
                <p className="text-[20px] text-[#6B6B65] font-light leading-relaxed">
                  {sent === 'sent' ? P.contact.done_text : P.contact.sent_text}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative bg-white border border-[#E2E0DB] p-6 sm:p-10 lg:p-12 space-y-6">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={(form as { website?: string }).website ?? ''} onChange={e => setForm({ ...form, website: e.target.value } as typeof form)} />
                <span className="absolute top-0 left-0 right-0 h-1 flex" aria-hidden="true">
                  {['#3985FD', '#15D2A4', '#FFCA03', '#FC026F', '#8238EB', '#F85707'].map(c => <span key={c} className="flex-1" style={{ background: c }} />)}
                </span>
                <div className="pb-2">
                  <h3 className="font-serif text-[clamp(24px,2vw,30px)] text-[#000050] leading-tight">{P.contact.form_title}</h3>
                  <p className="mt-2 text-[16px] text-[#6B6B65] font-light">{P.contact.form_text}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[15px] font-medium text-[#000050] mb-2.5">
                      {P.contact.field_name}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#F4F3F0] border border-transparent px-5 py-4 text-[17px] text-[#1C1C1A] placeholder:text-[#A8A59F] focus:outline-none focus:bg-white focus:border-[#000050] transition-colors duration-200"
                      placeholder={P.contact.field_name_hint}
                    />
                  </div>
                  <div>
                    <label className="block text-[15px] font-medium text-[#000050] mb-2.5">
                      {P.contact.field_org}
                    </label>
                    <input
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      className="w-full bg-[#F4F3F0] border border-transparent px-5 py-4 text-[17px] text-[#1C1C1A] placeholder:text-[#A8A59F] focus:outline-none focus:bg-white focus:border-[#000050] transition-colors duration-200"
                      placeholder={P.contact.field_org_hint}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[15px] font-medium text-[#000050] mb-2.5">
                    {P.contact.field_email}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#F4F3F0] border border-transparent px-5 py-4 text-[17px] text-[#1C1C1A] placeholder:text-[#A8A59F] focus:outline-none focus:bg-white focus:border-[#000050] transition-colors duration-200"
                    placeholder={P.contact.field_email_hint}
                  />
                </div>
                <div>
                  <label htmlFor="ac-phone" className="block text-[15px] font-medium text-[#000050] mb-2.5">
                    {P.contact.phone_label}
                  </label>
                  <div className="flex gap-2">
                    <select
                      aria-label="Country code"
                      value={form.code}
                      onChange={(e) => setForm({ ...form, code: e.target.value })}
                      className="w-[118px] shrink-0 bg-[#F4F3F0] border border-transparent px-3 py-4 text-[17px] text-[#1C1C1A] focus:outline-none focus:bg-white focus:border-[#000050] transition-colors duration-200"
                    >
                      {COUNTRY_CODES.map(([c, n]) => <option key={c + n} value={c}>{n} {c}</option>)}
                    </select>
                    <input
                      id="ac-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^\d\s()-]/g, '') })}
                      className="min-w-0 flex-1 bg-[#F4F3F0] border border-transparent px-5 py-4 text-[17px] text-[#1C1C1A] placeholder:text-[#A8A59F] focus:outline-none focus:bg-white focus:border-[#000050] transition-colors duration-200"
                      placeholder="50 123 4567"
                    />
                  </div>
                </div>
                </div>
                <div>
                  <label className="block text-[15px] font-medium text-[#000050] mb-2.5">
                    {P.contact.field_message}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#F4F3F0] border border-transparent px-5 py-4 text-[17px] text-[#1C1C1A] placeholder:text-[#A8A59F] focus:outline-none focus:bg-white focus:border-[#000050] transition-colors duration-200 resize-none"
                    placeholder={P.contact.field_message_hint}
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={sending}
                    className="disabled:opacity-60 group/btn w-full sm:w-auto justify-center inline-flex items-center gap-3 text-[17px] font-medium text-white bg-[#F85707] px-8 py-4 transition-all duration-300 hover:bg-[#000050]"
                  >
                    {sending ? 'Sending…' : P.contact.field_button}
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" className="transition-transform duration-300 group-hover/btn:translate-x-1">
                      <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Location and email: below the form on phones and tablets */}
            <div className="lg:hidden border-t border-[#E2E0DB] divide-y divide-[#E2E0DB]">
              <div className="py-5">
                <p className="text-[15px] font-medium text-[#000050] mb-1.5">Location</p>
                <p className="text-[18px] text-[#1C1C1A] font-light leading-relaxed">
                  {P.contact.location_text}
                </p>
              </div>
              <div className="py-5">
                <p className="text-[15px] font-medium text-[#000050] mb-1.5">Get in touch</p>
                <a href={`mailto:${P.contact.email_text}`} className="text-[18px] text-[#F85707] hover:text-[#D94A05] transition-colors">
                  {P.contact.email_text}
                </a>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}
