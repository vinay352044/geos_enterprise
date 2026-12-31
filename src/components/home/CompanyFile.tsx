import { Check, FileText } from 'lucide-react'
import { PrintButton } from '@/components/home/PrintButton'
import { BrandMark } from '@/components/ui/BrandMark'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CLIENT_NAMES } from '@/data/clients'
import { companyInfo } from '@/data/companyInfo'

const CONTENTS = [
  'Company particulars: firm, office, GSTIN, fleet and permits',
  'Clients served',
  'Papers, sent to your inbox on request',
]

const PARTICULARS = [
  ['Name of firm', companyInfo.name],
  ['Established', `${companyInfo.establishedYear}, Ahmedabad`],
  ['Founder', companyInfo.founder],
  ['Led by', 'George Varghese, Managing Partner, and Anish George, Partner'],
  ['Office', companyInfo.address.full],
  ['GSTIN', companyInfo.gst],
  ['Fleet', '400+ Boleros on 112 duty, plus cars, SUVs and vans on other contracts'],
  ['Permits and cover', 'All India Permit, commercial insurance'],
  ['Dispatch', 'Staffed day and night'],
  ['Tender contact', `${companyInfo.phone}, ${companyInfo.email}`],
]

const PAPERS = [
  'Company profile',
  'GST registration',
  'All India Permit',
  'Commercial insurance',
  'Client list',
  'Work orders and completion letters',
]

function mailto(subject: string) {
  return `mailto:${companyInfo.email}?subject=${encodeURIComponent(subject)}`
}

const paperHeading = 'font-mono text-[16px] font-bold tracking-[0.06em]'

export function CompanyFile() {
  return (
    <section id="file" className="section-py bg-night-2">
      <div className="container-wide grid items-start gap-x-12 gap-y-9 lg:grid-cols-[1fr_2fr] print:block">
        <div className="lg:sticky lg:top-28 print:hidden">
          <SectionHeading
            title="Company details for your tender"
            subtitle="GSTIN, fleet, permits and clients on one page. Print it for your bid file, or ask us to email the papers."
          />
          <div className="mt-6 flex flex-col items-start gap-3">
            <PrintButton />
            <a href={mailto('Full tender file')} className="text-link">Ask for the full tender file by email</a>
          </div>
          <ul className="mt-6 flex flex-col gap-2.5 border-t border-line pt-5">
            {CONTENTS.map((c) => (
              <li key={c} className="flex gap-2.5">
                <Check size={20} strokeWidth={2.6} className="mt-[3px] flex-shrink-0 text-plate" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div id="company-paper" className="rounded-md bg-paper p-[clamp(20px,3vw,44px)] text-ink shadow-paper">
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b-[3px] border-double border-ink pb-4">
            <div className="flex items-center gap-3">
              <BrandMark />
              <div>
                <p className="font-mono text-[20px] font-bold leading-tight tracking-[0.08em]">GEOS ENTERPRISES</p>
                <p className="text-[14px] text-ink-muted">Fleet and vehicle services, Ahmedabad</p>
              </div>
            </div>
            <p className="font-mono text-[14px] leading-snug">
              COMPANY FILE
              <br />
              For tender evaluation
            </p>
          </div>

          <h3 className={`${paperHeading} mb-1 mt-6`}>A. COMPANY PARTICULARS</h3>
          <dl className="text-[16px]">
            {PARTICULARS.map(([label, value]) => (
              <div key={label} className="grid gap-x-4 border-b border-rule py-3 last:border-0 sm:grid-cols-[34%_1fr]">
                <dt className="font-semibold">{label}</dt>
                <dd className={label === 'GSTIN' ? 'font-mono' : 'break-words'}>{value}</dd>
              </div>
            ))}
          </dl>

          <h3 className={`${paperHeading} mb-2 mt-6`}>B. CLIENTS SERVED</h3>
          <p>{CLIENT_NAMES.join(', ')}.</p>

          <h3 className={`${paperHeading} mb-2.5 mt-6 print:hidden`}>C. PAPERS</h3>
          <ul className="grid gap-2.5 sm:grid-cols-2 print:hidden">
            {PAPERS.map((p) => (
              <li key={p}>
                <a
                  href={mailto(`Tender file: ${p}`)}
                  className="flex min-h-[50px] items-center gap-2.5 rounded-lg border border-edge bg-white px-3 py-2 text-[16px] leading-snug transition-colors hover:border-signal hover:text-signal"
                >
                  <FileText size={20} className="flex-shrink-0 text-signal" aria-hidden />
                  <span className="flex-1">{p}</span>
                  <span className="font-mono text-[13px] font-bold text-ink-muted">BY EMAIL</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <p className="w-[260px] border-t border-ink pt-1.5 text-[14px] text-ink-muted">Authorised signatory</p>
            <span className="stamp px-4 text-center leading-[1.3]">
              GEOS Enterprises
              <br />
              Ahmedabad · Since 1988
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
