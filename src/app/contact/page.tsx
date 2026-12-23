'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { TextField } from '@mui/material'
import { ArrowRight, CheckCircle, Mail, MapPin, Phone } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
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
        title="Talk to the fleet desk"
        lead="Quotes, tenders, contract queries or a vehicle you saw in the marketplace. Call for the fastest answer."
      />

      <section className="section-py bg-mist">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <ul>
              {contactInfo.map(({ icon: Icon, title, value, href, sub }) => (
                <li key={title} className="border-b border-line first:border-t">
                  <a href={href} className="group flex gap-4 py-5">
                    <Icon size={22} className="mt-1 flex-shrink-0 text-crimson" aria-hidden />
                    <span className="min-w-0">
                      <span className="block text-[14px] text-slate-muted">
                        {title}. {sub}
                      </span>
                      <span className="mt-0.5 block break-words font-heading text-[18px] font-bold leading-snug text-navy group-hover:text-accent">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div id="map" className="mt-8 h-[280px] overflow-hidden rounded-xl border border-line bg-white">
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

          <div className="self-start rounded-2xl bg-white p-5 shadow-card ring-1 ring-line sm:p-9">
            {submitted ? (
              <div role="status" className="py-14 text-center">
                <CheckCircle size={52} strokeWidth={1.75} className="mx-auto text-success" aria-hidden />
                <h2 className="mt-6 text-[28px]">Message sent</h2>
                <p className="mt-3 text-[17px] text-slate-muted">We reply within 24 hours.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn btn-outline mt-8">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <h2 className="mb-7 text-[28px]">Send a message</h2>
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
                  <p role="alert" className="mt-5 rounded-lg bg-error/10 p-4 text-[15px] text-error">
                    Your message was not sent. Try again, or email {companyInfo.email}.
                  </p>
                )}

                <button type="submit" disabled={mutation.isPending} className="btn btn-navy mt-7 min-h-[56px] w-full text-[16px]">
                  {mutation.isPending ? 'Sending…' : 'Send message'}
                  {!mutation.isPending && <ArrowRight size={18} aria-hidden />}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
