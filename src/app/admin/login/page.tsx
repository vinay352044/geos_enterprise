'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { BrandMark } from '@/components/ui/BrandMark'

export default function AdminLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json()
      if (data.success) {
        router.push('/admin/marketplace')
      } else {
        setError('Wrong username or password.')
      }
    } catch {
      setError('Could not reach the server. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-night px-[18px] py-10">
      <div className="w-full max-w-[420px] rounded-md bg-paper p-6 shadow-paper sm:p-9">
        <BrandMark />
        <h1 className="mt-5 text-[32px]">Admin login</h1>
        <p className="mt-2 text-ink-muted">Add, edit and remove vehicles for sale.</p>

        <form onSubmit={handleSubmit} className="mt-7 grid gap-5">
          <div>
            <label htmlFor="username" className="field-label">Username</label>
            <input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              autoCapitalize="none"
              className="field"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="field-label">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="field"
              required
            />
          </div>
          {error && <p role="alert" className="font-medium text-stamp">{error}</p>}
          <button type="submit" disabled={loading} className="btn btn-signal">
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <Link href="/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-signal hover:underline">
          Back to website
        </Link>
      </div>
    </div>
  )
}
