'use client'

import { useEffect, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Loader2, Phone } from 'lucide-react'
import { VehicleProfile } from '@/components/fleet/VehicleProfile'
import { TripIdeas } from '@/components/home/TripIdeas'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useOtp } from '@/hooks/useOtp'
import { useAppSelector } from '@/store'
import { submitLeadApi } from '@/lib/api'
import { leadFormSchema, type LeadFormData } from '@/lib/validators'
import { FLEET } from '@/lib/fleet'
import { PHONE_HREF } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { companyInfo } from '@/data/companyInfo'

const DEFAULTS: LeadFormData = {
  serviceType: 'trip',
  vehicleCount: '1',
  customerName: '',
  vehicleType: 'Sedan',
  pickupLocation: '',
  dropLocation: '',
  tripStartDate: '',
  tripEndDate: '',
  tripStartTime: '',
  contactNumber: '',
  additionalNotes: '',
}

const SERVICES = [
  { value: 'trip', label: 'A vehicle for a trip' },
  { value: 'contract', label: 'Vehicles on contract' },
] as const

const STEPS = [
  { title: 'Fill the slip', text: 'Pick-up, date and the vehicle you want.' },
  { title: 'We call you', text: 'A fleet manager, within 2 hours.' },
  { title: 'Your vehicle arrives', text: 'Commercially plated, with its driver.' },
]

/* A radio that looks like a tile: the input covers it, the span shows its state */
const tile =
  'flex h-full w-full rounded-lg border border-edge bg-white text-ink transition-colors peer-hover:border-ink-muted peer-checked:border-signal peer-checked:bg-signal peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus'

function todayIso() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

interface FieldProps {
  id: string
  label: string
  error?: string
  optional?: boolean
  className?: string
  children: React.ReactNode
}

function Field({ id, label, error, optional, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="font-normal text-ink-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export function CallBasisForm() {
  const [step, setStep] = useState<'details' | 'verify' | 'done'>('details')
  const [code, setCode] = useState('')
  const submittedToken = useRef<string | null>(null)
  const prefill = useAppSelector((s) => s.form.prefill)
  const otp = useOtp()

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<LeadFormData>({ resolver: zodResolver(leadFormSchema), defaultValues: DEFAULTS })

  const startDate = useWatch({ control, name: 'tripStartDate' })
  const vehicleType = useWatch({ control, name: 'vehicleType' })

  // Carry over what was picked elsewhere on the page
  useEffect(() => {
    if (prefill?.serviceType) setValue('serviceType', prefill.serviceType)
    if (prefill?.vehicleType) setValue('vehicleType', prefill.vehicleType)
  }, [prefill, setValue])

  const { mutate: submitLead, ...lead } = useMutation({
    mutationFn: submitLeadApi,
    onSuccess: (res) => {
      if (res.success) setStep('done')
    },
  })

  const sendRequest = (sessionToken: string) => submitLead({ ...getValues(), sessionToken })

  // The number is verified: send the request without asking for another click
  useEffect(() => {
    if (!otp.sessionToken || submittedToken.current === otp.sessionToken) return
    submittedToken.current = otp.sessionToken
    submitLead({ ...getValues(), sessionToken: otp.sessionToken })
  }, [otp.sessionToken, submitLead, getValues])

  const onDetails = (data: LeadFormData) => {
    otp.reset()
    lead.reset()
    setCode('')
    otp.sendOtp(data.contactNumber)
    setStep('verify')
  }

  const startOver = () => {
    otp.reset()
    lead.reset()
    reset(DEFAULTS)
    setCode('')
    setStep('details')
  }

  const aria = (name: keyof LeadFormData) => ({
    id: name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  const leadError = lead.isError
    ? 'Your request did not go through. Check your connection and try again.'
    : lead.data && !lead.data.success
      ? lead.data.error || 'Your request did not go through. Try again.'
      : null

  return (
    <section id="trip" className="section-py bg-night-2">
      <div className="container-wide grid items-start gap-x-14 gap-y-9 lg:grid-cols-[1fr_1.35fr]">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="02 · One-off"
            title="A vehicle for a trip"
            subtitle="Fill one slip. A fleet manager calls you back within 2 hours."
          />
          <ol className="mt-6 flex flex-col gap-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex items-start gap-3.5">
                <span
                  aria-hidden
                  className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-plate font-heading text-[22px] font-bold leading-none text-night"
                >
                  {i + 1}
                </span>
                <span>
                  <strong className="block font-semibold">{s.title}</strong>
                  <span className="text-[16px] text-haze">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="panel mt-7 max-w-[420px] px-5 py-4">
            <p className="text-[15px] text-haze">Rather talk? Dispatch is open 24×7.</p>
            <a
              href={PHONE_HREF}
              className="inline-flex min-h-12 items-center gap-2.5 font-heading text-[clamp(28px,8vw,32px)] font-bold leading-none text-glow hover:underline"
            >
              <Phone size={24} aria-hidden />
              {companyInfo.phone}
            </a>
          </div>
        </div>

        <div id="call-basis-form" className="rounded-[10px] bg-paper text-ink shadow-paper">
          {/* Slip header, torn along the dashed line */}
          <div className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b-2 border-dashed border-edge px-[clamp(18px,2.6vw,30px)] py-[18px]">
            <div>
              <p className="font-mono text-[22px] font-bold leading-tight tracking-[0.14em]">REQUEST SLIP</p>
              <p className="mt-0.5 text-[14px] text-ink-muted">Fill one slip. We call in 2 hours.</p>
            </div>
            <span className="stamp">100% Taxi Plated</span>
            <span aria-hidden className="absolute -bottom-[11px] -left-[10px] h-5 w-5 rounded-full bg-night-2" />
            <span aria-hidden className="absolute -bottom-[11px] -right-[10px] h-5 w-5 rounded-full bg-night-2" />
          </div>

          <div className="px-[clamp(18px,2.6vw,30px)] pb-7 pt-6">
            {step === 'details' && (
              <form
                onSubmit={handleSubmit(onDetails)}
                noValidate
                aria-label="Vehicle request slip"
                className="grid gap-x-4 gap-y-[18px] sm:grid-cols-2"
              >
                <fieldset className="min-w-0 sm:col-span-2">
                  <legend className="field-label">I need</legend>
                  <div className="grid gap-2.5 sm:flex">
                    {SERVICES.map((s) => (
                      <label key={s.value} className="relative">
                        <input
                          type="radio"
                          value={s.value}
                          {...register('serviceType')}
                          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                        <span className={cn(tile, 'min-h-12 items-center px-4 text-[16px] font-semibold')}>{s.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field id="pickupLocation" label="Pick-up" error={errors.pickupLocation?.message}>
                  <input {...register('pickupLocation')} {...aria('pickupLocation')} className="field" placeholder="City or address" />
                </Field>
                <Field id="dropLocation" label="Drop" optional error={errors.dropLocation?.message}>
                  <input {...register('dropLocation')} {...aria('dropLocation')} className="field" placeholder="City or address" />
                </Field>
                <Field id="tripStartDate" label="Date" error={errors.tripStartDate?.message}>
                  <input type="date" min={todayIso()} {...register('tripStartDate')} {...aria('tripStartDate')} className="field" />
                </Field>
                <Field id="tripEndDate" label="Until" optional error={errors.tripEndDate?.message}>
                  <input type="date" min={startDate || todayIso()} {...register('tripEndDate')} {...aria('tripEndDate')} className="field" />
                </Field>
                <Field id="tripStartTime" label="Pick-up time" optional error={errors.tripStartTime?.message}>
                  <input type="time" {...register('tripStartTime')} {...aria('tripStartTime')} className="field" />
                </Field>
                <Field id="vehicleCount" label="Number of vehicles" error={errors.vehicleCount?.message}>
                  <input inputMode="numeric" maxLength={3} {...register('vehicleCount')} {...aria('vehicleCount')} className="field" />
                </Field>

                <fieldset className="min-w-0 sm:col-span-2">
                  <legend className="field-label">Vehicle type</legend>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {FLEET.map((f) => (
                      <label key={f.category} className="relative">
                        <input
                          type="radio"
                          value={f.category}
                          {...register('vehicleType')}
                          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                        <span className={cn(tile, 'flex-col justify-end px-3 pb-2 pt-2.5 leading-tight')}>
                          <span aria-hidden className="mb-2 flex h-[42px] items-end">
                            <VehicleProfile
                              category={f.category}
                              variant={vehicleType === f.category ? 'lit' : 'paper'}
                              className="h-auto max-h-full w-auto max-w-full"
                            />
                          </span>
                          <span className="text-[16px] font-semibold">{f.category}</span>
                          <span className="text-[13px] opacity-85">up to {f.passengers}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field id="additionalNotes" label="Notes" optional error={errors.additionalNotes?.message} className="sm:col-span-2">
                  <textarea rows={2} {...register('additionalNotes')} {...aria('additionalNotes')} className="field" placeholder="Timings, stops, anything the driver should know" />
                </Field>

                <Field id="customerName" label="Your name" error={errors.customerName?.message}>
                  <input autoComplete="name" {...register('customerName')} {...aria('customerName')} className="field" placeholder="Full name" />
                </Field>
                <Field id="contactNumber" label="Mobile" error={errors.contactNumber?.message}>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    {...register('contactNumber')}
                    {...aria('contactNumber')}
                    className="field"
                    placeholder="10-digit mobile number"
                  />
                </Field>

                <div className="flex flex-wrap items-center gap-x-[18px] gap-y-3 sm:col-span-2">
                  <button type="submit" className="btn btn-signal min-h-[52px] px-7 max-sm:w-full">Send request</button>
                  <p className="flex-[1_1_220px] text-[14px] text-ink-muted">
                    We text a code to confirm your number. No payment.
                  </p>
                </div>
              </form>
            )}

            {step === 'verify' && (
              <div className="mx-auto max-w-[420px] py-4 sm:py-10">
                <h3 className="text-[32px] font-bold">Enter the 6-digit code</h3>
                <p className="mt-2 text-ink-muted">
                  {otp.isSending ? 'Sending a code to' : otp.sendError ? 'No code sent to' : 'Sent to'} +91 {getValues('contactNumber')}.{' '}
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className="font-semibold text-signal underline underline-offset-2"
                  >
                    Change details
                  </button>
                </p>

                {otp.verified ? (
                  <div className="mt-7" aria-live="polite">
                    {leadError ? (
                      <>
                        <p role="alert" className="rounded-lg bg-stamp/10 p-4 text-[16px] font-medium text-stamp">{leadError}</p>
                        <button
                          type="button"
                          onClick={() => otp.sessionToken && sendRequest(otp.sessionToken)}
                          disabled={lead.isPending}
                          className="btn btn-signal mt-4 w-full"
                        >
                          Send again
                        </button>
                      </>
                    ) : (
                      <p className="flex items-center gap-3 font-semibold">
                        <Loader2 size={20} className="animate-spin text-signal" aria-hidden />
                        Number confirmed. Sending your request…
                      </p>
                    )}
                  </div>
                ) : (
                  <form
                    className="mt-6"
                    onSubmit={(e) => {
                      e.preventDefault()
                      otp.verifyOtp(getValues('contactNumber'), code)
                    }}
                  >
                    <label htmlFor="otp-code" className="field-label">Code from the text message</label>
                    <input
                      id="otp-code"
                      autoFocus
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                      aria-invalid={!!otp.verifyError}
                      aria-describedby={otp.verifyError || otp.sendError ? 'otp-error' : undefined}
                      className="field h-16 text-center font-mono text-[30px] font-bold tracking-[0.35em]"
                    />
                    {(otp.verifyError || otp.sendError) && (
                      <p id="otp-error" role="alert" className="field-error">
                        {otp.verifyError || otp.sendError}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={code.length !== 6 || otp.isVerifying}
                      className="btn btn-signal mt-5 min-h-[52px] w-full"
                    >
                      {otp.isVerifying ? 'Checking…' : 'Confirm and send request'}
                    </button>
                    <button
                      type="button"
                      disabled={otp.countdown > 0 || otp.isSending}
                      onClick={() => otp.sendOtp(getValues('contactNumber'))}
                      className="mt-2 min-h-11 w-full text-[16px] font-semibold text-signal disabled:text-ink-muted"
                    >
                      {otp.countdown > 0 ? `Resend code in ${otp.countdown}s` : 'Resend code'}
                    </button>
                  </form>
                )}

                <p className="mt-6 border-t border-rule pt-4 text-[16px] text-ink-muted">
                  No code? Call{' '}
                  <a href={PHONE_HREF} className="whitespace-nowrap font-semibold text-signal hover:underline">
                    {companyInfo.phone}
                  </a>{' '}
                  and we take the request by phone.
                </p>
              </div>
            )}

            {step === 'done' && (
              <div role="status" className="mx-auto max-w-[460px] py-10 text-center sm:py-16">
                <span className="stamp stamp-in px-6 pb-2 pt-3 text-[clamp(22px,6vw,30px)]">Request sent</span>
                <p className="mt-8 text-[18px]">
                  A fleet manager will call +91 {getValues('contactNumber')} within 2 hours.
                </p>
                {lead.data?.data?.leadId && (
                  <p className="mt-3 text-ink-muted">
                    Your reference: <strong className="font-mono text-ink">{lead.data.data.leadId}</strong>
                  </p>
                )}
                <button type="button" onClick={startOver} className="btn btn-line mt-8 text-signal">
                  Request another vehicle
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <TripIdeas />
    </section>
  )
}
