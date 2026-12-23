'use client'

import Image from 'next/image'
import { VehicleProfile } from '@/components/fleet/VehicleProfile'
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  FormLabel,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material'
import {
  ArrowRight,
  Check,
  Minus,
  CheckCircle,
  Loader2,
  Lock,
  MapPin,
  Phone,
  Plus,
  Users,
  CalendarClock,
  MessageCircle,
} from 'lucide-react'
import { FLEET } from '@/lib/fleet'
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
  email: '',
  vehicleCount: 1,
  passengers: undefined,
  tripStartDate: '',
  tripEndDate: '',
  tripStartTime: '',
  tripEndTime: '',
  contactNumber: '',
  additionalNotes: '',
}

// One field height across the form
const COMPACT = { size: 'small' as const, sx: { '& .MuiOutlinedInput-root': { minHeight: 44 } } }

function Counter({
  label,
  value,
  min,
  placeholder,
  onChange,
}: {
  label: string
  value: number | undefined
  min: number
  placeholder?: string
  onChange: (v: number | undefined) => void
}) {
  return (
    <TextField
      {...COMPACT}
      label={label}
      value={value ?? ''}
      placeholder={placeholder}
      fullWidth
      slotProps={{
        inputLabel: { shrink: true },
        htmlInput: { readOnly: true, 'aria-live': 'polite', style: { textAlign: 'center', fontWeight: 600 } },
        input: {
          startAdornment: (
            <IconButton
              size="small"
              aria-label={`Fewer: ${label}`}
              disabled={!value || value <= min}
              onClick={() => onChange(value && value > min ? value - 1 : undefined)}
            >
              <Minus size={18} />
            </IconButton>
          ),
          endAdornment: (
            <IconButton size="small" aria-label={`More: ${label}`} onClick={() => onChange((value ?? 0) + 1)}>
              <Plus size={18} />
            </IconButton>
          ),
        },
      }}
    />
  )
}

const STEPS = ['Trip details', 'Verify number', 'Request sent']
const STEP_KEYS = ['details', 'verify', 'done'] as const

function Pin({ color }: { color: string }) {
  return (
    <InputAdornment position="start">
      <MapPin size={18} color={color} aria-hidden />
    </InputAdornment>
  )
}

function todayIso() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function CallBasisForm() {
  const [step, setStep] = useState<'details' | 'verify' | 'done'>('details')
  const [code, setCode] = useState('')
  const [showNotes, setShowNotes] = useState(false)
  const [pickerOpen, setPickerOpen] = useState<string | null>(null)
  const submittedToken = useRef<string | null>(null)
  const prefilledVehicleType = useAppSelector((s) => s.form.prefilledVehicleType)
  const otp = useOtp()
  const still = useReducedMotion()

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: DEFAULTS,
  })

  const trip = useWatch({ control })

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
    setShowNotes(false)
    otp.reset()
    lead.reset()
    reset(DEFAULTS)
    setCode('')
    setStep('details')
  }

  // Wires a react-hook-form field into an MUI TextField
  const field = (name: keyof LeadFormData, opts?: Parameters<typeof register>[1]) => {
    const { ref, ...rest } = register(name, opts)
    return { ...rest, id: name, inputRef: ref, error: !!errors[name], helperText: errors[name]?.message }
  }

  const leadError = lead.isError
    ? 'Your request did not go through. Check your connection and try again.'
    : lead.data && !lead.data.success
      ? lead.data.error || 'Your request did not go through. Try again.'
      : null

  return (
    <section id="call-basis-form" className="on-navy relative overflow-hidden bg-navy py-12 lg:pb-10 lg:pt-8">
      <Image
        src="https://images.unsplash.com/photo-1750715832092-120c462d4d65?w=1920&q=60&auto=format"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[50%_72%]"
      />
      <div aria-hidden className="absolute inset-0 bg-navy-dark/85" />
      <div className="container-wide relative max-w-[1240px]">
        <div className="mb-4 text-center">
          <h2 className="text-white">Request a vehicle</h2>
          <p className="mt-2 text-lg text-white/85">
            Tell us the trip. A fleet manager calls back within 2 hours with a quote.
          </p>
        </div>

        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            p: { xs: 3, sm: 5 },
            boxShadow: '0 30px 80px -20px rgba(2, 8, 23, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.08)',
          }}
        >
          <Stepper activeStep={STEP_KEYS.indexOf(step)} sx={{ mb: 4, maxWidth: 640, mx: 'auto' }}>
            {STEPS.map((label, i) => (
              <Step key={label} completed={i < STEP_KEYS.indexOf(step) || step === 'done'}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          {step === 'details' && (
            <motion.form
              key="details"
              initial={still ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit(onDetails)}
              noValidate
            >
              <Stack spacing={3}>
                <Box
                  sx={{
                    display: 'grid',
                    gap: 2,
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                  }}
                >
                  <TextField
                    {...field('pickupLocation')}
                    label="Pickup location"
                    {...COMPACT}
                    placeholder="e.g. ONGC Chandkheda, Ahmedabad"
                    autoComplete="street-address"
                    required
                    fullWidth
                    slotProps={{ input: { startAdornment: <Pin color="#166534" /> } }}
                  />
                  <TextField
                    {...field('dropLocation')}
                    label="Drop location (optional)"
                    {...COMPACT}
                    placeholder="e.g. Vadodara railway station"
                    fullWidth
                    slotProps={{ input: { startAdornment: <Pin color="#8a0729" /> } }}
                  />

                  {(
                    [
                      ['Pickup date & time', 'tripStartDate', 'tripStartTime', todayIso()],
                      ['Return date & time', 'tripEndDate', 'tripEndTime', trip.tripStartDate || todayIso()],
                    ] as const
                  ).map(([label, d, t, min]) => {
                    const err = errors[d]?.message || errors[t]?.message
                    return (
                      <TextField
                        key={d}
                        id={d}
                        // Text field with a placeholder until used; the native picker's dd/mm/yyyy mask is unreadable
                        type={pickerOpen === d || trip[d] ? 'datetime-local' : 'text'}
                        placeholder="Select date & time"
                        onFocus={(e) => {
                          setPickerOpen(d)
                          const input = e.target as HTMLInputElement
                          requestAnimationFrame(() => {
                            try {
                              input.showPicker?.()
                            } catch {
                              // Browser refused to open the picker; the user can still type the date
                            }
                          })
                        }}
                        onBlur={() => setPickerOpen(null)}
                        label={label}
                        {...COMPACT}
                        required
                        fullWidth
                        value={trip[d] && trip[t] ? `${trip[d]}T${trip[t]}` : ''}
                        onChange={(e) => {
                          setValue(d, e.target.value.slice(0, 10), { shouldValidate: !!errors[d] })
                          setValue(t, e.target.value.slice(11, 16), { shouldValidate: !!errors[t] })
                        }}
                        error={!!err}
                        helperText={err}
                        slotProps={{
                          inputLabel: { shrink: true },
                          input: {
                            startAdornment: (
                              <InputAdornment position="start">
                                <CalendarClock size={18} color="#56657C" aria-hidden />
                              </InputAdornment>
                            ),
                          },
                          htmlInput: { min: `${min}T00:00` },
                        }}
                      />
                    )
                  })}
                </Box>

                <FormControl error={!!errors.vehicleType} required>
                  <FormLabel id="vehicle-label" sx={{ mb: 1.5, fontWeight: 500 }}>
                    Vehicle
                  </FormLabel>
                  <Controller
                    name="vehicleType"
                    control={control}
                    render={({ field: f }) => (
                      <ToggleButtonGroup
                        exclusive
                        value={f.value || null}
                        onChange={(_, v) => v && f.onChange(v)}
                        aria-labelledby="vehicle-label"
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: { xs: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' },
                          gap: 1.5,
                          '& .MuiToggleButtonGroup-grouped': {
                            m: 0,
                            border: '1px solid #D8E0EB !important',
                            borderRadius: '12px !important',
                          },
                        }}
                      >
                        {VEHICLE_CATEGORIES.filter((c) => c !== 'All').map((category) => (
                          <ToggleButton
                            key={category}
                            value={category}
                            disableRipple
                            sx={{
                              position: 'relative',
                              flexDirection: 'column',
                              gap: 1,
                              px: 1,
                              py: 2,
                              color: 'text.primary',
                              bgcolor: '#fff',
                              transition: 'border-color .15s, box-shadow .15s',
                              '&:hover': { bgcolor: '#fff', borderColor: '#94A3B8 !important' },
                              '&.Mui-focusVisible': { outline: '3px solid #1E40AF', outlineOffset: 2 },
                              '&.Mui-selected, &.Mui-selected:hover': {
                                bgcolor: '#fff',
                                borderColor: '#0D2B5E !important',
                                boxShadow: '0 0 0 1px #0D2B5E',
                              },
                              '&.Mui-selected .tile-check': { opacity: 1 },
                            }}
                          >
                            <span
                              aria-hidden
                              className="tile-check absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-navy text-white opacity-0 transition-opacity"
                            >
                              <Check size={12} strokeWidth={3} />
                            </span>
                            <VehicleProfile category={category} variant="solid" className="h-9 w-20" />
                            <span className="text-sm font-semibold leading-tight text-navy">{category}</span>
                            <span className="flex items-center gap-1 text-sm text-slate-muted">
                              <Users size={14} aria-hidden />
                              {FLEET.find((x) => x.category === category)?.seats}
                            </span>
                          </ToggleButton>
                        ))}
                      </ToggleButtonGroup>
                    )}
                  />
                  {errors.vehicleType && <FormHelperText>Please pick a vehicle</FormHelperText>}
                </FormControl>

                <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
                  <Controller
                    name="vehicleCount"
                    control={control}
                    render={({ field: f }) => (
                      <Counter label="Number of vehicles" value={f.value} min={1} onChange={f.onChange} />
                    )}
                  />
                  <Controller
                    name="passengers"
                    control={control}
                    render={({ field: f }) => (
                      <Counter
                        label="Passengers (optional)"
                        placeholder="Tap + to add"
                        value={f.value}
                        min={1}
                        onChange={f.onChange}
                      />
                    )}
                  />
                </Box>

                <Box
                  sx={{
                    display: 'grid',
                    gap: 2,
                    alignItems: 'start',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: '1fr 1fr 1fr auto' },
                  }}
                >
                  <TextField
                    {...field('customerName')}
                    {...COMPACT}
                    label="Full name"
                    autoComplete="name"
                    placeholder="e.g. Ramesh Patel"
                    slotProps={{ inputLabel: { shrink: true } }}
                    required
                    fullWidth
                  />
                  <TextField
                    {...field('contactNumber', { setValueAs: (v: string) => v.replace(/\D/g, '') })}
                    label="Mobile number"
                    {...COMPACT}
                    type="tel"
                    autoComplete="tel-national"
                    required
                    fullWidth
                    slotProps={{
                      input: { startAdornment: <InputAdornment position="start">+91</InputAdornment> },
                      htmlInput: { inputMode: 'numeric', maxLength: 10 },
                    }}
                  />
                  <TextField
                    {...field('email')}
                    {...COMPACT}
                    label="Email (optional)"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    slotProps={{ inputLabel: { shrink: true } }}
                    fullWidth
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<ArrowRight size={18} aria-hidden />}
                    sx={{
                      minHeight: 44,
                      height: 44,
                      py: 0,
                      px: 4,
                      fontSize: 16,
                      whiteSpace: 'nowrap',
                      bgcolor: '#F9C80E',
                      color: '#071631',
                      '&:hover': { bgcolor: '#E3B400' },
                    }}
                  >
                    Continue
                  </Button>
                </Box>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  {showNotes ? (
                    <TextField
                      {...field('additionalNotes')}
                      label="Notes (optional)"
                      placeholder="Passengers, luggage, gate pass or permit needs"
                      multiline
                      minRows={2}
                      fullWidth
                      autoFocus
                    />
                  ) : (
                    <Button
                      onClick={() => setShowNotes(true)}
                      startIcon={<Plus size={16} aria-hidden />}
                      sx={{
                        minHeight: 0,
                        px: 0,
                        py: 0,
                        color: 'secondary.main',
                        '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
                      }}
                    >
                      Add notes
                    </Button>
                  )}

                  <p className="flex items-center gap-1.5 text-sm text-slate-muted">
                    <Lock className="size-3.5" aria-hidden /> We text a code to confirm. No payment.
                  </p>
                </div>
              </Stack>
            </motion.form>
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
                      <p role="alert" className="rounded-lg bg-error/10 p-4 text-[15px] text-error">
                        {leadError}
                      </p>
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
                  <label htmlFor="otp-code" className="field-label">
                    Verification code
                  </label>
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
        </Paper>
        <p className="mt-5 text-center text-[15px] text-white/85">
          Prefer to{' '}
          <a href={PHONE_HREF} className="whitespace-nowrap font-bold text-plate hover:underline">
            call {companyInfo.phone}
          </a>{' '}
          or{' '}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('geos:open-chat'))}
            className="font-bold text-plate hover:underline"
          >
            <MessageCircle size={16} className="mr-1 inline-block align-[-3px]" aria-hidden />
            chat with us here
          </button>
          ? Available 24×7.
        </p>
      </div>
    </section>
  )
}
