'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink, ImageOff, Pencil, Plus, Trash2 } from 'lucide-react'
import { formatCurrency, formatKm } from '@/lib/utils'
import type { MarketplaceListing } from '@/types'

type AdminListing = MarketplaceListing & { hidden: boolean }

const LOAD_ERROR = 'The vehicle list did not load. Refresh the page, or log in again.'

function Thumb({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative grid aspect-[4/3] w-24 flex-shrink-0 place-items-center overflow-hidden rounded bg-rule/50 text-ink-muted sm:w-36">
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="144px"
          className="object-cover"
          unoptimized={src.startsWith('http')}
          onError={() => setFailed(true)}
        />
      ) : (
        <ImageOff size={22} aria-label="No photo" />
      )}
    </div>
  )
}

export default function AdminMarketplacePage() {
  const [listings, setListings] = useState<AdminListing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [target, setTarget] = useState<AdminListing | null>(null)
  const [deleting, setDeleting] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  const load = useCallback(
    () =>
      fetch('/api/admin/marketplace')
        .then((r) => r.json())
        .then((d) => {
          if (!d.success) throw new Error(d.error)
          // Newest first, so a vehicle just added is at the top
          setListings([...d.data].reverse())
          setError('')
        })
        .catch(() => setError(LOAD_ERROR))
        .finally(() => setLoading(false)),
    [],
  )

  useEffect(() => { load() }, [load])

  const askDelete = (listing: AdminListing) => {
    setTarget(listing)
    dialog.current?.showModal()
  }

  const confirmDelete = async () => {
    if (!target) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/marketplace/${target.id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      await load()
    } catch {
      setError(`${target.make} ${target.model} was not deleted. Refresh the page and try again.`)
    } finally {
      setDeleting(false)
      dialog.current?.close()
    }
  }

  const live = listings.filter((l) => !l.hidden).length

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[32px] sm:text-[40px]">Vehicles for sale</h1>
          {!loading && (
            <p className="mt-2 text-ink-muted">
              {live} on the website{listings.length > live && `, ${listings.length - live} hidden`}
            </p>
          )}
        </div>
        <Link href="/admin/marketplace/new" className="btn btn-signal max-sm:w-full">
          <Plus size={18} aria-hidden />
          Add vehicle
        </Link>
      </div>

      {error && <p role="alert" className="mt-6 rounded border border-stamp bg-white p-4 text-stamp">{error}</p>}

      {loading && <p role="status" className="mt-8 text-ink-muted">Loading vehicles…</p>}

      {!loading && !error && listings.length === 0 && (
        <p className="mt-8 rounded-md border border-rule bg-white p-6">
          No vehicles yet. Add one and it appears on the website straight away.
        </p>
      )}

      {listings.length > 0 && (
        <ul className="mt-8 divide-y divide-rule rounded-md border border-rule bg-white">
          {listings.map((l) => {
            const name = `${l.make} ${l.model}`
            return (
              <li key={l.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 p-4 sm:p-5">
                <div className="flex min-w-0 flex-1 basis-[280px] items-center gap-4 sm:gap-5">
                  <Thumb src={l.images[0]} alt={name} />
                  <div className="min-w-0">
                    <h2 className="text-[19px] leading-snug sm:text-[21px]">{name}</h2>
                    <p className="mt-1 text-[15px] text-ink-muted">
                      {l.year} · {formatKm(l.kmDriven)} · {l.seatingCapacity} seats
                    </p>
                    <p className="mt-1 font-semibold">
                      {!l.callForPrice && l.price ? formatCurrency(l.price) : 'Price on call'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 text-[15px] font-semibold">
                  {l.hidden ? (
                    <span className="stamp text-ink-muted">Hidden from website</span>
                  ) : (
                    <Link
                      href={`/marketplace/${l.slug}`}
                      target="_blank"
                      aria-label={`View ${name} on the website`}
                      className="inline-flex min-h-11 items-center gap-2 text-signal hover:underline"
                    >
                      <ExternalLink size={16} aria-hidden />
                      View
                    </Link>
                  )}
                  <Link
                    href={`/admin/marketplace/${l.id}/edit`}
                    aria-label={`Edit ${name}`}
                    className="inline-flex min-h-11 items-center gap-2 text-signal hover:underline"
                  >
                    <Pencil size={16} aria-hidden />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => askDelete(l)}
                    aria-label={`Delete ${name}`}
                    className="inline-flex min-h-11 items-center gap-2 text-stamp hover:underline"
                  >
                    <Trash2 size={16} aria-hidden />
                    Delete
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="delete-title"
        className="m-auto w-[min(440px,calc(100vw-36px))] rounded-md bg-white p-6 text-ink shadow-paper backdrop:bg-night-deep/70 sm:p-8"
      >
        <h2 id="delete-title" className="text-[26px]">Delete this vehicle?</h2>
        <p className="mt-3 text-ink-muted">
          {target && `${target.year} ${target.make} ${target.model}`} will be removed for good. This cannot be undone.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="button" autoFocus onClick={() => dialog.current?.close()} disabled={deleting} className="btn btn-line">
            Keep it
          </button>
          <button type="button" onClick={confirmDelete} disabled={deleting} className="btn bg-stamp text-white">
            {deleting ? 'Deleting…' : 'Delete vehicle'}
          </button>
        </div>
      </dialog>
    </>
  )
}
