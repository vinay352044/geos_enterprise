'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowLeft, CarFront, ChevronRight, ClipboardList, MessageCircle, Phone, Send, X } from 'lucide-react'
import { companyInfo } from '@/data/companyInfo'
import { GEOS_FAQ, INDIA_FAQ } from '@/data/faq'
import { PHONE_HREF } from '@/lib/constants'

type Message = { from: 'bot' | 'user'; text: string }

const ALL_FAQ = [...GEOS_FAQ, ...INDIA_FAQ]
const WA_URL = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent('Hi GEOS, I want to enquire about your fleet.')}`

// ponytail: keyword match over the FAQ, not a real model; swap for an API when GEOS wants live answers
function reply(text: string): string {
  const words = text.toLowerCase().match(/[a-z]{4,}/g) ?? []
  let best = { score: 0, a: '' }
  for (const f of ALL_FAQ) {
    const hay = (f.q + ' ' + f.a).toLowerCase()
    const score = words.filter((w) => hay.includes(w)).length
    if (score > best.score) best = { score, a: f.a }
  }
  return best.score >= 2
    ? best.a
    : `A fleet manager can answer that. Send the request form, or call dispatch on ${companyInfo.phone} (24×7).`
}

function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

const rowClass =
  'flex w-full items-center gap-3 rounded-xl bg-white px-4 py-3 text-left ring-1 ring-line transition hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const firstRef = useRef<HTMLButtonElement>(null)

  useEffect(() => firstRef.current?.focus(), [])
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [messages, typing])

  const ask = (q: string, answer?: string) => {
    if (!q.trim()) return
    setMessages((m) => [...m, { from: 'user', text: q }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { from: 'bot', text: answer ?? reply(q) }])
    }, 600)
  }

  const goToForm = () => {
    onClose()
    document.getElementById('call-basis-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  const home = messages.length === 0

  return (
    <div
      id="geos-chat"
      role="dialog"
      aria-modal="false"
      aria-labelledby="geos-chat-title"
      className="fixed bottom-24 right-4 z-[70] flex max-h-[min(640px,calc(100dvh-120px))] w-[380px] max-w-[calc(100vw-32px)] origin-bottom-right animate-[chat-pop_0.25s_ease-out] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-16px_rgba(13,43,94,0.45)] ring-1 ring-line sm:right-6"
    >
      <header className="flex items-center gap-3 bg-navy px-5 py-4 text-white">
        {!home && (
          <button
            type="button"
            onClick={() => setMessages([])}
            aria-label="Back to topics"
            className="grid size-9 place-items-center rounded-lg bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-plate"
          >
            <ArrowLeft size={16} aria-hidden />
          </button>
        )}
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-plate font-heading font-extrabold text-navy">
          G
        </span>
        <div className="flex-1">
          <p id="geos-chat-title" className="font-heading font-bold">
            GEOS Support
          </p>
          <p className="text-sm text-white/75">Instant answers · team calls back within 2 hours</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="grid size-9 place-items-center rounded-lg bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-plate"
        >
          <X size={16} aria-hidden />
        </button>
      </header>

      <div ref={bodyRef} className="flex-1 overflow-y-auto bg-mist p-4">
        {home ? (
          <>
            <p className="px-1 font-semibold text-navy">What do you need?</p>
            <ul className="mt-3 space-y-2">
              <li>
                <button ref={firstRef} type="button" onClick={goToForm} className={rowClass}>
                  <ClipboardList size={18} className="text-accent" aria-hidden />
                  <span className="flex-1">
                    <span className="block font-semibold text-navy">Request a vehicle</span>
                    <span className="block text-sm text-slate-muted">Quote within 2 hours</span>
                  </span>
                  <ChevronRight size={16} className="text-slate-muted" aria-hidden />
                </button>
              </li>
              <li>
                <Link href="/marketplace" onClick={onClose} className={rowClass}>
                  <CarFront size={18} className="text-accent" aria-hidden />
                  <span className="flex-1">
                    <span className="block font-semibold text-navy">Buy a used vehicle</span>
                    <span className="block text-sm text-slate-muted">From our taxi-plated fleet</span>
                  </span>
                  <ChevronRight size={16} className="text-slate-muted" aria-hidden />
                </Link>
              </li>
              <li className="grid grid-cols-2 gap-2">
                <a
                  href={PHONE_HREF}
                  className={rowClass}
                  aria-label={`Call dispatch on ${companyInfo.phone}, open 24×7`}
                >
                  <Phone size={18} className="text-accent" aria-hidden />
                  <span className="font-semibold text-navy">Call</span>
                </a>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowClass}
                  aria-label="Chat on WhatsApp (opens WhatsApp)"
                >
                  <span className="text-[#128C7E]">
                    <WhatsAppIcon size={18} />
                  </span>
                  <span className="font-semibold text-navy">WhatsApp</span>
                </a>
              </li>
            </ul>

            <p className="mt-6 px-1 font-semibold text-navy">Common questions</p>
            <ul className="mt-3 space-y-2">
              {ALL_FAQ.map((f) => (
                <li key={f.q}>
                  <button type="button" onClick={() => ask(f.q, f.a)} className={`${rowClass} text-sm text-navy`}>
                    <span className="flex-1">{f.q}</span>
                    <ChevronRight size={16} className="text-slate-muted" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div role="log" aria-live="polite" className="flex flex-col gap-3">
            {messages.map((m, i) => (
              <p
                key={i}
                className={
                  m.from === 'user'
                    ? 'max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-navy px-4 py-2.5 text-[15px] text-white'
                    : 'max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-[15px] leading-relaxed text-slate ring-1 ring-line'
                }
              >
                <span className="sr-only">{m.from === 'user' ? 'You: ' : 'GEOS: '}</span>
                {m.text}
              </p>
            ))}
            {typing && (
              <p className="self-start rounded-2xl bg-white px-4 py-2.5 text-sm text-slate-muted ring-1 ring-line">
                Typing…
              </p>
            )}
            {!typing && messages.at(-1)?.from === 'bot' && (
              <button
                type="button"
                onClick={goToForm}
                className="self-start rounded-full bg-plate px-4 py-2 text-sm font-semibold text-navy hover:brightness-95"
              >
                Request a vehicle
              </button>
            )}
          </div>
        )}
      </div>

      <form
        className="flex gap-2 border-t border-line bg-white p-3"
        onSubmit={(e) => {
          e.preventDefault()
          ask(input)
        }}
      >
        <label htmlFor="geos-chat-input" className="sr-only">
          Type your question
        </label>
        <input
          id="geos-chat-input"
          type="text"
          autoComplete="off"
          placeholder="Type your question…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="min-h-11 flex-1 rounded-full bg-mist px-4 text-[15px] outline-none ring-1 ring-line focus:bg-white focus:ring-2 focus:ring-accent"
        />
        <button
          type="submit"
          aria-label="Send"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-white hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Send size={16} aria-hidden />
        </button>
      </form>
    </div>
  )
}

const fab =
  'group relative grid size-14 place-items-center rounded-full text-white shadow-[0_14px_32px_-10px_rgba(0,0,0,0.4)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

// Hover/focus label to the left of each button
function Tip({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-navy-deep px-3 py-1.5 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  )
}

export function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false)
  const [formInView, setFormInView] = useState(false)
  const chatBtn = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  // Other components open the chat with window.dispatchEvent(new Event('geos:open-chat'))
  useEffect(() => {
    const open = () => setChatOpen(true)
    window.addEventListener('geos:open-chat', open)
    return () => window.removeEventListener('geos:open-chat', open)
  }, [])

  useEffect(() => {
    if (!chatOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setChatOpen(false)
      chatBtn.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [chatOpen])

  // On phones the buttons would sit on top of the booking form's fields
  useEffect(() => {
    const form = document.getElementById('call-basis-form')
    if (!form) return
    const io = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting))
    io.observe(form)
    return () => {
      io.disconnect()
      setFormInView(false)
    }
  }, [pathname])

  function close() {
    setChatOpen(false)
    chatBtn.current?.focus()
  }

  if (pathname.startsWith('/admin')) return null

  return (
    <>
      {chatOpen && <ChatPanel onClose={close} />}

      {/* Top to bottom: call, WhatsApp, chat. Chat sits last so its panel opens right above it. */}
      <div
        className={`fixed bottom-5 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6 ${formInView && !chatOpen ? 'max-lg:invisible' : ''}`}
      >
        {!chatOpen && (
          <>
            <a
              href={PHONE_HREF}
              aria-label={`Call GEOS dispatch on ${companyInfo.phone}, open 24×7`}
              className={`${fab} bg-accent`}
            >
              <Phone size={22} aria-hidden />
              <Tip>Call 24×7</Tip>
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with GEOS on WhatsApp (opens WhatsApp)"
              className={`${fab} bg-[#25D366]`}
            >
              <WhatsAppIcon size={26} />
              <Tip>WhatsApp</Tip>
            </a>
          </>
        )}
        <button
          ref={chatBtn}
          type="button"
          onClick={() => (chatOpen ? close() : setChatOpen(true))}
          aria-label={chatOpen ? 'Close chat' : 'Open GEOS chat'}
          aria-expanded={chatOpen}
          aria-controls="geos-chat"
          className={`${fab} bg-navy`}
        >
          {chatOpen ? <X size={22} aria-hidden /> : <MessageCircle size={24} aria-hidden />}
          {!chatOpen && <Tip>Ask GEOS</Tip>}
        </button>
      </div>

      <style>{`
        @keyframes chat-pop {
          from { opacity: 0; transform: scale(0.95) translateY(12px); }
          to { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          #geos-chat { animation: none; }
        }
      `}</style>
    </>
  )
}
