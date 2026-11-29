'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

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

type Which = 'help' | 'services' | null

type Props = {
  /** `up` opens panels above the buttons (desktop hero bottom); `down` expands inline (mobile). */
  direction?: 'up' | 'down'
  onNavigate?: () => void
}

function Panel({ groups, accent, onNavigate }: { groups: PathGroup[]; accent: 'green' | 'gold'; onNavigate?: () => void }) {
  const rule = accent === 'green' ? 'bg-[#1f5d3a]' : 'bg-[color:var(--gold-line)]'
  return (
    <div className="hero-path-panel overflow-hidden rounded-2xl border border-[color:var(--gold-hair)] bg-[color:var(--paper)] text-left shadow-[0_50px_90px_-40px_rgba(61,31,10,0.55)]">
      <div className={`h-[3px] ${rule}`} />
      <div className="p-5 md:p-6">
      <p className="eyebrow">{accent === 'green' ? 'Community · free of charge' : 'Professional services · clear fees'}</p>
      <p className="mb-4 mt-1 font-display text-2xl text-[color:var(--espresso)]">
        {accent === 'green' ? 'How can we help you?' : 'Explore our services'}
      </p>
      <div className={groups.length > 1 ? 'grid gap-4 sm:grid-cols-2' : ''}>
        {groups.map((g, i) => (
          <div key={g.title ?? i}>
            {g.title ? <p className="eyebrow mb-2 !text-[0.6rem] !text-[color:var(--ink-soft)]">{g.title}</p> : null}
            <ul className="space-y-0.5">
              {g.links.map((l) => (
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
          </div>
        ))}
      </div>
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
      <Panel groups={helpGroups} accent="green" onNavigate={close} />
    ) : open === 'services' ? (
      <Panel groups={serviceGroups} accent="gold" onNavigate={close} />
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
        <div id="hero-path-panel" className="absolute bottom-full left-1/2 mb-3 w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2">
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
