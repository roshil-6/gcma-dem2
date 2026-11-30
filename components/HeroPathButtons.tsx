'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  OFFICE_PHONE_DISPLAY,
  OFFICE_PHONE_TEL,
  OFFICE_PHONE_WHATSAPP,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
} from '@/lib/contact-channels'

type PathLink = { href: string; label: string; note?: string }
type PathGroup = { title?: string; links: PathLink[] }

/** Free, community side: people who need help. */
export const helpGroups: PathGroup[] = [
  {
    links: [
      { href: '/services#immigration-fraud', label: 'Report a scam', note: 'Immigration fraud & cheating agents' },
      { href: '/charity-support', label: 'Charity & medical aid', note: 'Medical assistance, girl-student education' },
      { href: '/english-classes/govt-students', label: 'English classes — Govt school students' },
      { href: '/english-classes/private-students', label: 'English classes — Private school students' },
      { href: '/break-the-silence/student-tutor', label: 'Break the Silence — student / tutor' },
      { href: '/volunteer', label: 'Become a volunteer', note: 'GCMA – Together for Humanity' },
    ],
  },
]

/** Paid side: professional services with clear fees. */
export const serviceGroups: PathGroup[] = [
  {
    title: 'Study & migration',
    links: [
      { href: '/study-abroad', label: 'Study abroad advice' },
      { href: '/migration-advice', label: 'Migration advice' },
      { href: '/migration-advice/skilled-migration/australia', label: 'Skill assessment — Australia' },
      { href: '/migration-advice/skilled-migration/canada', label: 'Skilled migration — Canada' },
      { href: '/visit-visa', label: 'Visit visa' },
      { href: '/travel', label: 'Travel & UAE job search' },
      { href: '/english-classes/adults', label: 'English Academy (IELTS / OET)' },
    ],
  },
  {
    title: 'Nursing & NCLEX',
    links: [
      { href: '/nursing-registration', label: 'Global nursing registration' },
      { href: '/nclex-syllabus', label: 'NCLEX-RN syllabus' },
      { href: '/nurses/australia', label: 'Australia' },
      { href: '/nurses/canada', label: 'Canada' },
      { href: '/nurses/new-zealand', label: 'New Zealand' },
      { href: '/nurses/united-kingdom', label: 'United Kingdom' },
      { href: '/nurses/usa', label: 'USA' },
      { href: '/nurses/germany', label: 'Germany' },
      { href: '/nurses/malta', label: 'Malta' },
      { href: '/nurses/denmark', label: 'Denmark' },
      { href: '/nurses/uae', label: 'UAE' },
    ],
  },
]

/** Paid side, shortened for the "I need help" panel. */
export const helpServiceLinks: PathLink[] = [
  { href: '/study-abroad', label: 'Study abroad advice' },
  { href: '/migration-advice', label: 'Migration advice', note: 'Skilled migration, skill assessment' },
  { href: '/nursing-registration', label: 'Nursing registration', note: 'Australia, UK, Canada, USA & more' },
  { href: '/visit-visa', label: 'Visit visa' },
  { href: '/travel', label: 'Travel & UAE job search' },
  { href: '/english-classes/adults', label: 'English Academy (IELTS / OET)' },
]

/** Site directory: pages every visitor may need. */
export const directoryLinks: PathLink[] = [
  { href: '/contact', label: 'Contact us' },
  { href: '/about', label: 'About us' },
  { href: '/gcma-projects', label: 'GCMA projects' },
  { href: '/services', label: 'All services' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/nclex-syllabus', label: 'NCLEX syllabus' },
]


type ContactChannel = PathLink & { external?: boolean; badge?: string }

/** Every way to reach GCMA that the website offers. */
export const contactChannels: ContactChannel[] = [
  { href: OFFICE_PHONE_TEL, label: 'Call us', note: OFFICE_PHONE_DISPLAY, external: true, badge: 'Call' },
  { href: OFFICE_PHONE_WHATSAPP, label: 'Message us on WhatsApp', note: OFFICE_PHONE_DISPLAY, external: true, badge: 'Chat' },
  { href: WHATSAPP_URL, label: 'WhatsApp helpline', note: WHATSAPP_NUMBER_DISPLAY, external: true, badge: 'Chat' },
  { href: '/contact#get-in-touch-form', label: 'Contact form', note: 'Send your details and our team will get back to you', badge: 'Form' },
]

type Which = 'help' | 'services' | null

type Props = {
  /** `up` opens panels above the buttons (desktop hero bottom); `down` expands inline (mobile). */
  direction?: 'up' | 'down'
  onNavigate?: () => void
}

/** "I need help": every contact channel on the website. */
function ContactPanel({ onNavigate }: { onNavigate?: () => void }) {
  const rest = contactChannels.slice(2)
  return (
    <div className="hero-path-panel overflow-hidden rounded-2xl border border-[color:var(--gold-hair)] bg-[color:var(--paper)] text-left shadow-[0_50px_90px_-40px_rgba(61,31,10,0.55)]">
      <div className="h-[3px] bg-[color:var(--gold-line)]" />
      <div className="p-5 md:p-6">
        <p className="eyebrow">We are here for you</p>
        <p className="mb-4 mt-1 font-display text-2xl text-[color:var(--espresso)]">How would you like to reach us?</p>

        <div className="mb-3 flex flex-wrap items-center gap-4 rounded-xl bg-[color:var(--espresso)] px-4 py-3">
          <span className="min-w-0 flex-1">
            <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.2em]" style={{ color: '#e2b457' }}>Office line</span>
            <a href={OFFICE_PHONE_TEL} className="block font-display text-2xl" style={{ color: '#fbf8f1' }}>
              {OFFICE_PHONE_DISPLAY}
            </a>
          </span>
          <a href={OFFICE_PHONE_TEL} onClick={onNavigate} className="btn-gold inline-flex items-center gap-2 px-4 py-2 text-xs">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>
            Call
          </a>
          <a href={OFFICE_PHONE_WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: '#ffffff' }}>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2z"/></svg>
            Message
          </a>
        </div>

        <ul>
          {rest.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                onClick={onNavigate}
                {...(c.external && c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-start gap-3 border-b border-[rgba(176,138,62,0.18)] px-1 py-2.5 text-sm font-medium text-[color:var(--ink)] transition-colors hover:text-[color:var(--gold-line)]"
              >
                <span className="mt-0.5 shrink-0 rounded-full border border-[color:var(--gold-hair)] px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-[color:var(--gold-line)]">
                  {c.badge}
                </span>
                <span className="min-w-0">
                  {c.label}
                  <span className="block text-xs font-normal text-[color:var(--ink-soft)]">{c.note}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function LinkList({ links, onNavigate }: { links: PathLink[]; onNavigate?: () => void }) {
  return (
    <ul className="space-y-0.5">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            onClick={onNavigate}
            className="group flex items-start justify-between gap-3 border-b border-[rgba(176,138,62,0.18)] px-1 py-2 text-sm font-medium text-[color:var(--ink)] transition-colors hover:text-[color:var(--gold-line)]"
          >
            <span>
              {l.label}
              {l.note ? <span className="block text-xs font-normal text-[color:var(--ink-soft)]">{l.note}</span> : null}
            </span>
            <span aria-hidden className="translate-x-[-4px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** "Explore our services": community service (free) on one side, paid services on the other, page directory below. */
function ServicesPanel({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="hero-path-panel overflow-hidden rounded-2xl border border-[color:var(--gold-hair)] bg-[color:var(--paper)] text-left shadow-[0_50px_90px_-40px_rgba(61,31,10,0.55)]">
      <div className="grid md:grid-cols-2">
        <div className="border-t-[3px] border-[#1f5d3a] p-5 md:p-6">
          <p className="eyebrow !text-[#1f5d3a]">Free of charge</p>
          <p className="mb-3 mt-1 font-display text-2xl text-[color:var(--espresso)]">Community service</p>
          <LinkList links={helpGroups.flatMap((g) => g.links)} onNavigate={onNavigate} />
        </div>
        <div className="border-t-[3px] border-[color:var(--gold-line)] p-5 md:border-l md:border-l-[color:var(--gold-hair)] md:p-6">
          <p className="eyebrow">Professional · clear fees</p>
          <p className="mb-3 mt-1 font-display text-2xl text-[color:var(--espresso)]">Our services</p>
          <LinkList links={helpServiceLinks} onNavigate={onNavigate} />
        </div>
      </div>
      <div className="border-t border-[color:var(--gold-hair)] bg-[color:var(--ivory)] px-5 py-3 md:px-6">
        <nav aria-label="Site directory" className="flex flex-wrap items-center gap-x-1 gap-y-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em]">
          {directoryLinks.map((l, i) => (
            <span key={l.href} className="flex items-center">
              {i > 0 ? <span aria-hidden className="mx-2 text-[color:var(--gold-line)]">·</span> : null}
              <Link
                href={l.href}
                onClick={onNavigate}
                className={l.href === '/contact' ? 'text-[color:var(--gold-line)] hover:text-[color:var(--espresso)]' : 'text-[color:var(--ink-soft)] hover:text-[color:var(--gold-line)]'}
              >
                {l.label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </div>
  )
}

export default function HeroPathButtons({ direction = 'up', onNavigate }: Props) {
  const [open, setOpen] = useState<Which>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const toggle = (w: Exclude<Which, null>) => setOpen((cur) => (cur === w ? null : w))
  const close = () => {
    setOpen(null)
    onNavigate?.()
  }

  const panel =
    open === 'help' ? (
      <ContactPanel onNavigate={close} />
    ) : open === 'services' ? (
      <ServicesPanel onNavigate={close} />
    ) : null

  const chevron = (isOpen: boolean) => (
    <svg
      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )

  return (
    <div ref={rootRef} className="relative w-full">
      {direction === 'up' && panel ? (
        <div id="hero-path-panel" className={`absolute bottom-full left-1/2 mb-3 -translate-x-1/2 ${open === 'help' ? 'w-[min(40rem,calc(100vw-2rem))]' : 'w-[min(50rem,calc(100vw-2rem))]'}`}>
          {panel}
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          aria-expanded={open === 'help'}
          aria-controls="hero-path-panel"
          onClick={() => toggle('help')}
          className="btn-gold inline-flex items-center justify-center gap-2 px-8 py-4 text-base sm:min-w-[15rem]"
        >
          I need help
          {chevron(open === 'help')}
        </button>
        <button
          type="button"
          aria-expanded={open === 'services'}
          aria-controls="hero-path-panel"
          onClick={() => toggle('services')}
          className="btn-ivory px-8 py-4 text-base sm:min-w-[15rem]"
        >
          Explore our services
          {chevron(open === 'services')}
        </button>
      </div>

      {direction === 'down' && panel ? (
        <div id="hero-path-panel" className="mt-3">
          {panel}
        </div>
      ) : null}
    </div>
  )
}
