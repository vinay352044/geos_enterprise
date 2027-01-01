'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ExternalLink, LogOut } from 'lucide-react'
import { BrandMark } from '@/components/ui/BrandMark'

const actionClass = 'inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-mist hover:text-glow'

export function AdminHeader() {
  const router = useRouter()

  const logOut = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' })
    router.push('/admin/login')
  }

  return (
    <header className="bg-night text-snow">
      <div className="container-wide flex min-h-[68px] items-center justify-between gap-4">
        <Link href="/admin/marketplace" className="flex items-center gap-3">
          <BrandMark />
          <span className="font-heading text-[19px] font-semibold leading-tight max-sm:sr-only">Marketplace admin</span>
        </Link>
        <div className="flex items-center gap-5 sm:gap-7">
          <Link href="/marketplace" target="_blank" className={actionClass}>
            <ExternalLink size={16} aria-hidden />
            View website
          </Link>
          <button type="button" onClick={logOut} className={actionClass}>
            <LogOut size={16} aria-hidden />
            Log out
          </button>
        </div>
      </div>
    </header>
  )
}
