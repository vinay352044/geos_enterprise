'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { TextField } from '@mui/material'
import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PHONE_HREF } from '@/lib/constants'
import { contactFormSchema, type ContactFormValues } from '@/lib/validators'
import { submitContactApi } from '@/lib/api'
import { companyInfo } from '@/data/companyInfo'

const contactInfo = [
  {
    icon: Phone,
    title: 'Call',
    value: companyInfo.phone,
    href: PHONE_HREF,
    sub: 'Open 24×7',
  },
  {
    icon: Mail,
    title: 'Email',
    value: companyInfo.email,
    href: `mailto:${companyInfo.email}`,
    sub: 'We reply within 24 hours',
  },
  {
    icon: MapPin,
    title: 'Visit',
    value: companyInfo.address.full,
    href: '#map',
    sub: 'Head office',
  },
]

const HAVE_READY = [
  { title: 'For a trip', text: 'Pick-up place, date and time, number of passengers, and any stops on the way.' },
  { title: 'For a contract', text: 'Work site, number and type of vehicles, start date and how long you need them.' },
  { title: 'For a tender', text: 'Tender number, last date for bids and the list of papers to submit.' },
  { title: 'For a used vehicle', text: 'The name and year of the vehicle, and when you would like to see it.' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', phone: '', subject: '', message: '' },
  })

  const mutation = useMutation({
    mutationFn: submitContactApi,
    onSuccess: (data) => {
      if (data.success) {
        setSubmitted(true)
        reset()
      }
    },
  })

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data as unknown as Record<string, unknown>)
  }

  const sendFailed = mutation.isError || (mutation.data && !mutation.data.success)

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to dispatch"
        lead="Quotes, tenders, contract queries or a vehicle you saw in the marketplace. Call for the fastest answer."
      />

      <section className="section-py">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <ul>
              {contactInfo.map(({ icon: Icon, title, value, href, sub }) => (
                <li key={title} className="border-b border-line first:border-t">
                  <a href={href} className="group flex gap-4 py-5">
                    <Icon size={22} className="mt-1 flex-shrink-0 text-plate" aria-hidden />
                    <span className="min-w-0">
                      <span className="block text-[15px] text-haze">
                        {title}. {sub}
                      </span>
                      <span className="mt-0.5 block break-words font-heading text-[24px] font-semibold leading-tight group-hover:text-glow">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div id="map" className="mt-8 scroll-mt-24 h-[280px] overflow-hidden rounded-[14px] border border-line bg-panel-2">
              <iframe
                src={companyInfo.mapEmbedUrl}
                width="100%"
                height="100%"
                className="border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GEOS Enterprises location map"
              />
            </div>
          </div>

          <div className="self-start rounded-[10px] bg-paper p-5 text-ink shadow-paper sm:p-8">
            {submitted ? (
              <div role="status" className="py-14 text-center">
                <h2 className="stamp stamp-in px-6 pb-2 pt-3 text-[clamp(22px,6vw,30px)]">Message sent</h2>
                <p className="mt-7 text-[18px]">We reply within 24 hours.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn btn-line mt-8 text-signal">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <h2 className="mb-6 text-[36px]">Send a message</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} label="Your name" fullWidth error={!!errors.name} helperText={errors.name?.message} />
                  )}
                />
                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} label="Email address" type="email" fullWidth error={!!errors.email} helperText={errors.email?.message} />
                  )}
                />
                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} label="Mobile number" fullWidth placeholder="10-digit number" inputProps={{ maxLength: 10 }} error={!!errors.phone} helperText={errors.phone?.message} />
                  )}
                />
                <Controller
                  name="subject"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} label="Subject" fullWidth error={!!errors.subject} helperText={errors.subject?.message} />
                  )}
                />
                <div className="md:col-span-2">
                  <Controller
                    name="message"
                    control={control}
                    render={({ field }) => (
                      <TextField {...field} label="Message" multiline rows={5} fullWidth error={!!errors.message} helperText={errors.message?.message} />
                    )}
                  />
                </div>
              </div>

                {sendFailed && (
                  <p role="alert" className="mt-5 rounded-lg bg-stamp/10 p-4 text-[16px] font-medium text-stamp">
                    Your message was not sent. Try again, or email {companyInfo.email}.
                  </p>
                )}

                <button type="submit" disabled={mutation.isPending} className="btn btn-signal mt-6 min-h-[52px] w-full">
                  {mutation.isPending ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section-py bg-night-2">
        <div className="container-wide">
          <SectionHeading
            title="What to have ready"
            subtitle="These details let us answer you on the first call."
          />
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {HAVE_READY.map((item) => (
              <div key={item.title} className="border-t-2 border-plate pt-4">
                <dt className="font-heading text-[24px] font-semibold leading-tight">{item.title}</dt>
                <dd className="mt-1.5 text-mist">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
