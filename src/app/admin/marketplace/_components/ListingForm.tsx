'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Check, ImageOff, ImagePlus, X } from 'lucide-react'
import { ListingCard } from '@/components/marketplace/ListingCard'
import { cn, formatCurrency } from '@/lib/utils'
import type { MarketplaceListing, VehicleCondition } from '@/types'

const COMMON_FEATURES = [
  'AC', 'GPS', 'Music System', 'Reverse Camera', 'Leather Seats', 'Sunroof', 'Push Back Seats', 'First Aid Kit', 'Fire Extinguisher',
]
const CONDITIONS: VehicleCondition[] = ['Excellent', 'Good', 'Fair']

const splitFeatures = (text: string) => text.split(',').map((s) => s.trim()).filter(Boolean)
const numberText = (n?: number | null) => (n ? String(n) : '')

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-md border border-rule bg-white p-5 sm:p-7">
      <h2 className="text-[22px]">{title}</h2>
      {hint && <p className="mt-1 text-[15px] text-ink-muted">{hint}</p>}
      <div className="mt-5">{children}</div>
    </section>
  )
}

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
}

function Field({ label, hint, name, required, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label}
        {!required && <span className="font-normal text-ink-muted"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        aria-describedby={hint ? `${name}-hint` : undefined}
        className="field"
        {...input}
      />
      {hint && <p id={`${name}-hint`} className="mt-1.5 text-[14px] text-ink-muted">{hint}</p>}
    </div>
  )
}

function Choice({ checked, children, ...input }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label
      className={cn(
        'flex min-h-12 cursor-pointer items-center justify-center rounded border px-1.5 text-center text-[15px] font-semibold leading-tight has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus',
        checked ? 'border-signal bg-signal text-white' : 'border-edge bg-white hover:border-ink',
      )}
    >
      <input type="radio" checked={checked} className="sr-only" {...input} />
      {children}
    </label>
  )
}

function Photo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return <span className="grid h-full place-items-center text-ink-muted"><ImageOff size={22} aria-label="Photo did not load" /></span>
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="220px"
      className="object-cover"
      unoptimized={src.startsWith('http')}
      onError={() => setFailed(true)}
    />
  )
}

/** Adds a vehicle, or edits the one passed in. */
export function ListingForm({ listing }: { listing?: MarketplaceListing }) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [images, setImages] = useState<string[]>(listing?.images ?? [])
  const [form, setForm] = useState({
    make: listing?.make ?? '',
    model: listing?.model ?? '',
    year: String(listing?.year ?? new Date().getFullYear()),
    kmDriven: listing ? String(listing.kmDriven) : '',
    registrationType: listing?.registrationType ?? 'Commercial / Taxi Plate',
    insuranceValidity: listing?.insuranceValidity ?? '',
    engineCC: numberText(listing?.engineCC),
    seatingCapacity: numberText(listing?.seatingCapacity),
    condition: listing?.condition ?? ('Good' as VehicleCondition),
    price: numberText(listing?.price),
    callForPrice: listing?.callForPrice ?? false,
    taxiPlated: listing?.taxiPlated ?? true,
    description: listing?.description ?? '',
    features: listing?.features.join(', ') ?? '',
  })

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }))
  const bind = (key: 'make' | 'model' | 'year' | 'kmDriven' | 'registrationType' | 'insuranceValidity' | 'engineCC' | 'seatingCapacity' | 'price' | 'features') => ({
    name: key,
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(key, e.target.value),
  })

  const features = splitFeatures(form.features)
  const data = {
    ...form,
    make: form.make.trim(),
    model: form.model.trim(),
    year: Number(form.year),
    kmDriven: Number(form.kmDriven),
    engineCC: Number(form.engineCC),
    seatingCapacity: Number(form.seatingCapacity),
    price: form.callForPrice || !form.price ? null : Number(form.price),
    features,
    images,
  }

  const toggleFeature = (name: string) =>
    set('features', (features.includes(name) ? features.filter((f) => f !== name) : [...features, name]).join(', '))

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    if (!input.files?.length) return
    setUploading(true)
    setPhotoError('')
    try {
      const body = new FormData()
      for (const file of Array.from(input.files)) body.append('images', file)
      const res = await fetch('/api/admin/upload', { method: 'POST', body })
      const result = await res.json()
      if (!result.success) throw new Error()
      setImages((prev) => [...prev, ...result.data.urls])
    } catch {
      setPhotoError('The photos did not upload. Try again with fewer or smaller photos.')
    } finally {
      setUploading(false)
      input.value = ''
    }
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    const specifications = Object.fromEntries(
      Object.entries({
        ...listing?.specifications,
        Make: data.make,
        Model: data.model,
        Year: form.year,
        'KMs Driven': `${data.kmDriven.toLocaleString('en-IN')} km`,
        Registration: form.registrationType,
        Insurance: form.insuranceValidity,
        Engine: data.engineCC ? `${data.engineCC}cc` : '',
        Seating: `${data.seatingCapacity} Passengers`,
        Condition: form.condition,
      }).filter(([, value]) => value),
    )
    try {
      const res = await fetch(listing ? `/api/admin/marketplace/${listing.id}` : '/api/admin/marketplace', {
        method: listing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, specifications }),
      })
      const result = await res.json()
      if (!result.success) throw new Error()
      router.push('/admin/marketplace')
      router.refresh()
    } catch {
      setError('The vehicle was not saved. Check your connection and try again. If you were logged out, log in from another tab first.')
      setSaving(false)
    }
  }

  return (
    <>
      <Link href="/admin/marketplace" className="inline-flex min-h-11 items-center gap-2 font-semibold text-signal hover:underline">
        <ArrowLeft size={16} aria-hidden />
        All vehicles
      </Link>
      <h1 className="mb-7 mt-2 text-[32px] sm:text-[40px]">
        {listing ? `Edit ${listing.make} ${listing.model}` : 'Add a vehicle'}
      </h1>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <form onSubmit={save} className="grid min-w-0 gap-5">
          <Section title="Photos" hint="The first photo is the cover. Buyers see it in the list.">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {images.map((src, i) => (
                <li key={src} className="overflow-hidden rounded border border-rule">
                  <div className="relative aspect-[4/3] bg-rule/50">
                    <Photo src={src} alt={`Photo ${i + 1}`} />
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.filter((s) => s !== src))}
                      aria-label={`Remove photo ${i + 1}`}
                      className="absolute right-1.5 top-1.5 grid h-10 w-10 place-items-center rounded bg-night/80 text-white hover:bg-stamp"
                    >
                      <X size={18} aria-hidden />
                    </button>
                  </div>
                  {i === 0 ? (
                    <p className="grid min-h-11 place-items-center text-[14px] font-semibold text-ink-muted">Cover photo</p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setImages((prev) => [src, ...prev.filter((s) => s !== src)])}
                      className="min-h-11 w-full text-[14px] font-semibold text-signal hover:underline"
                    >
                      Make cover
                    </button>
                  )}
                </li>
              ))}
              <li>
                <label className="flex h-full min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded border-2 border-dashed border-edge p-3 text-center font-semibold text-signal hover:border-signal has-focus-visible:outline-3 has-focus-visible:outline-focus">
                  <ImagePlus size={24} aria-hidden />
                  <span aria-live="polite">{uploading ? 'Uploading…' : 'Add photos'}</span>
                  <input type="file" accept="image/*" multiple onChange={upload} disabled={uploading} className="sr-only" />
                </label>
              </li>
            </ul>
            {photoError && <p role="alert" className="field-error">{photoError}</p>}
          </Section>

          <Section title="Vehicle">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Make" required placeholder="Toyota" {...bind('make')} />
              <Field label="Model" required placeholder="Innova Crysta 2.4 GX" {...bind('model')} />
              <Field label="Year" required type="number" inputMode="numeric" min={2000} max={new Date().getFullYear() + 1} {...bind('year')} />
              <Field label="Kilometres driven" required type="number" inputMode="numeric" min={0} placeholder="145000" {...bind('kmDriven')} />
              <Field label="Seats" required type="number" inputMode="numeric" min={1} max={60} placeholder="7" hint="Count the driver's seat too." {...bind('seatingCapacity')} />
              <Field label="Engine size in cc" type="number" inputMode="numeric" min={0} placeholder="2393" {...bind('engineCC')} />
            </div>
            <fieldset className="mt-5">
              <legend className="field-label">Condition</legend>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {CONDITIONS.map((c) => (
                  <Choice key={c} name="condition" checked={form.condition === c} onChange={() => set('condition', c)}>{c}</Choice>
                ))}
              </div>
            </fieldset>
          </Section>

          <Section title="Price">
            <fieldset>
              <legend className="sr-only">How to show the price</legend>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <Choice name="priceMode" checked={!form.callForPrice} onChange={() => set('callForPrice', false)}>Show a price</Choice>
                <Choice name="priceMode" checked={form.callForPrice} onChange={() => set('callForPrice', true)}>Price on call</Choice>
              </div>
            </fieldset>
            {!form.callForPrice && (
              <div className="mt-5 sm:max-w-[320px]">
                <Field
                  label="Price in rupees"
                  required
                  type="number"
                  inputMode="numeric"
                  min={1}
                  placeholder="1350000"
                  hint={data.price ? `Buyers see ${formatCurrency(data.price)}` : 'Numbers only, no commas.'}
                  {...bind('price')}
                />
              </div>
            )}
          </Section>

          <Section title="Papers">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Registration type" required {...bind('registrationType')} />
              <Field label="Insurance valid until" placeholder="December 2027" {...bind('insuranceValidity')} />
            </div>
            <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
              <input
                type="checkbox"
                checked={form.taxiPlated}
                onChange={(e) => set('taxiPlated', e.target.checked)}
                className="h-5 w-5 accent-signal"
              />
              Taxi plated
            </label>
          </Section>

          <Section title="Description and features">
            <label htmlFor="description" className="field-label">Description</label>
            <textarea
              id="description"
              required
              rows={4}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Service history, recent repairs, who it suits."
              className="field"
            />
            <div className="mt-5" role="group" aria-label="Common features">
              <p className="field-label">Features</p>
              <div className="flex flex-wrap gap-2">
                {COMMON_FEATURES.map((f) => {
                  const on = features.includes(f)
                  return (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleFeature(f)}
                      className={cn(
                        'inline-flex min-h-11 items-center gap-1.5 rounded border px-3.5 text-[15px] font-medium',
                        on ? 'border-signal bg-signal text-white' : 'border-edge bg-white hover:border-ink',
                      )}
                    >
                      {on && <Check size={15} aria-hidden />}
                      {f}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="mt-5">
              <Field label="All features" hint="Tap the ones above or type your own, with commas between." {...bind('features')} />
            </div>
          </Section>

          <div className="sticky bottom-0 z-10 -mx-[18px] border-t border-rule bg-paper px-[18px] py-3 sm:mx-0 sm:px-0">
            {error && <p role="alert" className="mb-3 font-medium text-stamp">{error}</p>}
            <div className="flex gap-3">
              <button type="submit" disabled={saving || uploading} className="btn btn-signal flex-1 sm:flex-none">
                {saving ? 'Saving…' : uploading ? 'Uploading photos…' : listing ? 'Save changes' : 'Add vehicle'}
              </button>
              <Link href="/admin/marketplace" className="btn btn-line">Cancel</Link>
            </div>
          </div>
        </form>

        <aside aria-label="Preview" className="max-lg:hidden lg:sticky lg:top-6">
          <p className="field-label">How buyers see it</p>
          {/* The real card from the website. Inert, because its links have nowhere to go yet */}
          <div inert className="rounded-md bg-night p-4 text-snow">
            <ListingCard
              key={images[0] ?? 'no-photo'}
              listing={{
                ...data,
                id: listing?.id ?? 'preview',
                slug: listing?.slug ?? 'preview',
                make: data.make || 'Make',
                model: data.model || 'and model',
                specifications: {},
              }}
            />
          </div>
        </aside>
      </div>
    </>
  )
}
