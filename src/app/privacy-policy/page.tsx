import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { SEO_DEFAULTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Privacy Policy — GEOS Enterprises',
  description: 'Privacy policy for GEOS Enterprises fleet logistics website.',
  alternates: { canonical: `${SEO_DEFAULTS.url}/privacy-policy` },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy policy" />

      <section className="section-py bg-white">
        <div className="container-wide">
          <p className="mb-10 text-[15px] text-slate-muted">Last updated: March 2025</p>

          <div className="max-w-[680px] space-y-9">
            {[
              {
                title: '1. Information We Collect',
                body: 'We collect information you provide when submitting booking requests or contact forms, including your name, mobile number, pickup/drop locations, and trip details. This information is used solely for processing your booking request.',
              },
              {
                title: '2. How We Use Your Information',
                body: 'Your information is used to contact you regarding your booking request, provide fleet services, and improve our service quality. We do not sell or share your personal information with third parties.',
              },
              {
                title: '3. Data Security',
                body: 'We implement appropriate technical and organizational measures to protect your personal information. OTP verification is used to ensure that your mobile number is valid and belongs to you.',
              },
              {
                title: '4. Contact Us',
                body: null,
              },
            ].map((section) => (
              <div key={section.title}>
                <h2 className="mb-3 text-[22px]">
                  {section.title}
                </h2>
                {section.body ? (
                  <p className="text-[17px] leading-relaxed">
                    {section.body}
                  </p>
                ) : (
                  <p className="text-[17px] leading-relaxed">
                    For any privacy-related queries, contact us at{' '}
                    <a href="mailto:info@geosenterprises.com" className="font-medium text-accent underline underline-offset-2">
                      info@geosenterprises.com
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
