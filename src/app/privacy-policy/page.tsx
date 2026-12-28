import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { companyInfo } from '@/data/companyInfo'
import { SEO_DEFAULTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What GEOS Enterprises collects when you request a vehicle or send a message, why, and who handles it.',
  alternates: { canonical: `${SEO_DEFAULTS.url}/privacy-policy` },
}

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: '1. What we collect',
    body: [
      'When you request a vehicle: your name, mobile number, pick-up and drop locations, dates and times, the vehicle you want and any notes you add.',
      'When you send a message from the contact page: your name, email address, mobile number, subject and message.',
      'We also use your IP address to limit repeated requests and prevent misuse of the forms.',
    ],
  },
  {
    title: '2. How we use it',
    body: [
      'To confirm your mobile number, call you back, arrange your vehicle and answer your message. We do not sell your information.',
    ],
  },
  {
    title: '3. Who handles it for us',
    body: [
      'We use outside services to run this website. An SMS provider receives your mobile number to send the confirmation code. Email and Google Sheets services carry and store requests so our team can act on them. Our hosting provider runs the site.',
      'We may also share information when the law requires it.',
    ],
  },
  {
    title: '4. Maps and links to other services',
    body: [
      'The contact page shows a Google map, and some buttons open WhatsApp. Those services have their own privacy policies and may collect information, including through cookies.',
    ],
  },
  {
    title: '5. How long we keep it',
    body: [
      'We keep requests and messages for as long as we need them to serve you and to meet our legal and accounting duties.',
    ],
  },
  {
    title: '6. Your choices',
    body: [
      'You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. We may need to keep some records where the law requires it.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy policy" />

      <section className="section-py">
        <div className="container-wide">
          <p className="mb-10 text-[15px] text-haze">Last updated: December 2026</p>

          <div className="max-w-[680px] space-y-9">
            {SECTIONS.map((section) => (
              <div key={section.title}>
                <h2 className="mb-2 text-[28px] font-semibold">{section.title}</h2>
                <div className="space-y-3 text-mist">
                  {section.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <h2 className="mb-2 text-[28px] font-semibold">7. Contact us</h2>
              <p className="text-mist">
                For any question about your information, write to{' '}
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="break-words font-semibold text-glow underline underline-offset-2"
                >
                  {companyInfo.email}
                </a>{' '}
                or to {companyInfo.name}, {companyInfo.address.full}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
