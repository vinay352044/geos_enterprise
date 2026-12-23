'use client'

import { useEffect, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { ArrowRight, CheckCircle, Loader2, Phone } from 'lucide-react'
import { TripSlip } from '@/components/home/TripSlip'
import { useOtp } from '@/hooks/useOtp'
import { useAppSelector } from '@/store'
import { submitLeadApi } from '@/lib/api'
import { leadFormSchema, type LeadFormData } from '@/lib/validators'
import { PHONE_HREF, VEHICLE_CATEGORIES } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'

const DEFAULTS = {
  customerName: '',
  vehicleType: '' as LeadFormData['vehicleType'],
  pickupLocation: '',
  dropLocation: '',
  tripStartDate: '',
  tripEndDate: '',
  tripStartTime: '',
  tripEndTime: '',
  contactNumber: '',
  additionalNotes: '',
}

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
        {optional && <span className="font-normal text-slate-muted"> (optional)</span>}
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
  const tripDraft = useAppSelector((s) => s.form.tripDraft)
  const prefilledVehicleType = useAppSelector((s) => s.form.prefilledVehicleType)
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

  const trip = useWatch({ control })

  // Carry over whatever was filled in the hero or picked in the fleet line-up
  useEffect(() => {
    if (!tripDraft) return
    if (tripDraft.pickupLocation) setValue('pickupLocation', tripDraft.pickupLocation)
    if (tripDraft.dropLocation) setValue('dropLocation', tripDraft.dropLocation)
    if (tripDraft.tripStartDate) setValue('tripStartDate', tripDraft.tripStartDate)
  }, [tripDraft, setValue])

  useEffect(() => {
    if (prefilledVehicleType) setValue('vehicleType', prefilledVehicleType as LeadFormData['vehicleType'])
  }, [prefilledVehicleType, setValue])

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
    <section id="call-basis-form" className="on-navy section-py bg-navy">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-white">Request a vehicle on call basis</h2>
          <p className="mt-4 max-w-[460px] text-[17px] leading-relaxed text-white/80">
            Tell us the trip. A fleet specialist calls you back within 2 hours with a quote, for a
            single day or a monthly contract.
          </p>
          <TripSlip trip={trip} className="mt-9 hidden lg:block" />
          <p className="mt-7 text-[15px] text-white/80">
            Prefer to talk it through?{' '}
            <a href={PHONE_HREF} className="whitespace-nowrap font-bold text-plate hover:underline">
              Call {companyInfo.phone}
            </a>
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-lift sm:p-8">
          {step === 'details' && (
            <form onSubmit={handleSubmit(onDetails)} noValidate className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <Field id="pickupLocation" label="Pickup location" error={errors.pickupLocation?.message}>
                <input {...register('pickupLocation')} {...aria('pickupLocation')} className="field" placeholder="City, office or site" />
              </Field>
              <Field id="dropLocation" label="Drop location" error={errors.dropLocation?.message}>
                <input {...register('dropLocation')} {...aria('dropLocation')} className="field" placeholder="City, office or site" />
              </Field>

              <Field id="tripStartDate" label="Start date" error={errors.tripStartDate?.message}>
                <input type="date" min={todayIso()} {...register('tripStartDate')} {...aria('tripStartDate')} className="field" />
              </Field>
              <Field id="tripStartTime" label="Pickup time" error={errors.tripStartTime?.message}>
                <input type="time" {...register('tripStartTime')} {...aria('tripStartTime')} className="field" />
              </Field>
              <Field id="tripEndDate" label="End date" error={errors.tripEndDate?.message}>
                <input type="date" min={trip.tripStartDate || todayIso()} {...register('tripEndDate')} {...aria('tripEndDate')} className="field" />
              </Field>
              <Field id="tripEndTime" label="Drop-off time" error={errors.tripEndTime?.message}>
                <input type="time" {...register('tripEndTime')} {...aria('tripEndTime')} className="field" />
              </Field>

              <Field
                id="vehicleType"
                label="Vehicle"
                error={errors.vehicleType && 'Please select a vehicle'}
                className="sm:col-span-2"
              >
                <select {...register('vehicleType')} {...aria('vehicleType')} className="field">
                  <option value="">Select a vehicle</option>
                  {VEHICLE_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>

              <hr className="my-1 border-line sm:col-span-2" />

              <Field id="customerName" label="Your name" error={errors.customerName?.message}>
                <input autoComplete="name" {...register('customerName')} {...aria('customerName')} className="field" placeholder="Full name" />
              </Field>
              <Field id="contactNumber" label="Mobile number" error={errors.contactNumber?.message}>
                <div className="relative">
                  <span aria-hidden className="absolute inset-y-0 left-0 flex w-[54px] items-center justify-center border-r-[1.5px] border-line font-medium text-slate">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    {...register('contactNumber')}
                    {...aria('contactNumber')}
                    className="field pl-[68px]"
                    placeholder="10 digits"
                  />
                </div>
              </Field>
              <Field id="additionalNotes" label="Notes" optional error={errors.additionalNotes?.message} className="sm:col-span-2">
                <textarea rows={3} {...register('additionalNotes')} {...aria('additionalNotes')} className="field" placeholder="Passengers, luggage, gate pass or permit needs" />
              </Field>

              <div className="sm:col-span-2">
                <button type="submit" className="btn btn-navy min-h-[56px] w-full text-[16px]">
                  Verify number and send
                  <ArrowRight size={18} aria-hidden />
                </button>
                <p className="mt-3 text-center text-[14px] text-slate-muted">
                  We text a 6-digit code to confirm your number.
                </p>
              </div>
            </form>
          )}

          {step === 'verify' && (
            <div className="mx-auto max-w-[420px] py-6 sm:py-12">
              <h3 className="text-[24px] font-extrabold">Enter the 6-digit code</h3>
              <p className="mt-2 text-slate-muted">
                {otp.isSending ? 'Sending a code to' : 'Sent to'} +91 {getValues('contactNumber')}.{' '}
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="font-medium text-accent underline underline-offset-2"
                >
                  Change details
                </button>
              </p>

              {otp.verified ? (
                <div className="mt-8" aria-live="polite">
                  {leadError ? (
                    <>
                      <p role="alert" className="rounded-lg bg-error/10 p-4 text-[15px] text-error">{leadError}</p>
                      <button
                        type="button"
                        onClick={() => otp.sessionToken && sendRequest(otp.sessionToken)}
                        disabled={lead.isPending}
                        className="btn btn-navy mt-4 w-full"
                      >
                        Send again
                      </button>
                    </>
                  ) : (
                    <p className="flex items-center gap-3 font-medium text-navy">
                      <Loader2 size={20} className="animate-spin" aria-hidden />
                      Number verified. Sending your request…
                    </p>
                  )}
                </div>
              ) : (
                <form
                  className="mt-7"
                  onSubmit={(e) => {
                    e.preventDefault()
                    otp.verifyOtp(getValues('contactNumber'), code)
                  }}
                >
                  <label htmlFor="otp-code" className="field-label">Verification code</label>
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
                    className="field h-16 text-center font-plate text-[30px] font-bold tracking-[0.4em]"
                  />
                  {(otp.verifyError || otp.sendError) && (
                    <p id="otp-error" role="alert" className="field-error">
                      {otp.verifyError || otp.sendError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={code.length !== 6 || otp.isVerifying}
                    className="btn btn-navy mt-5 min-h-[56px] w-full text-[16px]"
                  >
                    {otp.isVerifying ? 'Checking…' : 'Send request'}
                  </button>
                  <button
                    type="button"
                    disabled={otp.countdown > 0 || otp.isSending}
                    onClick={() => otp.sendOtp(getValues('contactNumber'))}
                    className="mt-4 w-full text-[15px] font-medium text-accent disabled:text-slate-muted"
                  >
                    {otp.countdown > 0 ? `Resend code in ${otp.countdown}s` : 'Resend code'}
                  </button>
                </form>
              )}

              <p className="mt-8 border-t border-line pt-5 text-[15px] text-slate-muted">
                No code? Call us and we will take the request by phone.
                <a href={PHONE_HREF} className="mt-2 flex items-center gap-2 font-bold text-navy hover:text-accent">
                  <Phone size={16} aria-hidden />
                  {companyInfo.phone}
                </a>
              </p>
            </div>
          )}

          {step === 'done' && (
            <div role="status" className="mx-auto max-w-[440px] py-10 text-center sm:py-20">
              <CheckCircle size={52} strokeWidth={1.75} className="mx-auto text-success" aria-hidden />
              <h3 className="mt-6 text-[26px] font-extrabold">Request sent</h3>
              <p className="mt-3 text-[17px] text-slate-muted">
                A fleet specialist will call +91 {getValues('contactNumber')} within 2 hours with a quote.
              </p>
              {lead.data?.data?.leadId && (
                <p className="mt-5 text-[15px] text-slate">
                  Your reference: <strong className="text-navy">{lead.data.data.leadId}</strong>
                </p>
              )}
              <button type="button" onClick={startOver} className="btn btn-outline mt-8">
                Request another vehicle
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
