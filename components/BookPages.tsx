'use client'

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

type Props = {
  /** One child per book page. */
  children: ReactNode
  /** Short names shown in the page picker, same order as children. */
  titles: string[]
}

const TURN_MS = 900

function toRoman(n: number): string {
  const map: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
  let out = ''
  for (const [v, r] of map) {
    while (n >= v) {
      out += r
      n -= v
    }
  }
  return out
}

/**
 * Shows one full-screen "page" at a time and turns pages like a book.
 * Pages only turn on purpose (arrow keys, swipe, or the on-screen controls);
 * the mouse wheel just scrolls inside a page that is taller than the screen. Every page stays in
 * the DOM so content remains crawlable and in-page `#anchors` still work.
 */
export default function BookPages({ children, titles }: Props) {
  const pages = Children.toArray(children)
  const total = pages.length
  const [current, setCurrent] = useState(0)
  const [pickerOpen, setPickerOpen] = useState(false)
  /** The page that is physically flipping right now (gets a solid paper background). */
  const [moving, setMoving] = useState<number | null>(null)
  const lockRef = useRef(false)
  const pageRefs = useRef<(HTMLDivElement | null)[]>([])
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const goTo = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(total - 1, index))
      if (next === current || lockRef.current) return
      lockRef.current = true
      // Forward: the old page flips away. Backward: the new page flips back in.
      setMoving(next > current ? current : next)
      setCurrent(next)
      setPickerOpen(false)
      window.setTimeout(() => {
        lockRef.current = false
        setMoving(null)
      }, TURN_MS)
    },
    [current, total]
  )

  // Reset inner scroll of the page we land on.
  useEffect(() => {
    const el = pageRefs.current[current]
    if (el) el.scrollTop = 0
  }, [current])

  // Lock the document scroll while the book is mounted.
  useEffect(() => {
    const html = document.documentElement
    const prevHtml = html.style.overflow
    const prevBody = document.body.style.overflow
    html.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      html.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [])

  // `#anchor` links (e.g. /#break-the-silence) open the page that holds the anchor.
  useEffect(() => {
    const openHash = () => {
      const id = decodeURIComponent(window.location.hash.replace('#', ''))
      if (!id) return
      const target = document.getElementById(id)
      const host = target?.closest<HTMLElement>('[data-book-page]')
      if (host) {
        lockRef.current = false
        setCurrent(Number(host.dataset.bookPage))
      }
    }
    openHash()
    window.addEventListener('hashchange', openHash)
    return () => window.removeEventListener('hashchange', openHash)
  }, [])

  // Keyboard.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault()
        goTo(current + 1)
      } else if (['ArrowLeft', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault()
        goTo(current - 1)
      } else if (e.key === 'Home') {
        goTo(0)
      } else if (e.key === 'End') {
        goTo(total - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, goTo, total])

  // Swipe left/right on touch screens.
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(dx < 0 ? current + 1 : current - 1)
    }
  }

  return (
    <div
      className="book-root fixed inset-0 overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="book"
    >
      <div className="book-stage absolute inset-0">
        {pages.map((page, i) => {
          const state = i < current ? 'turned' : i === current ? 'current' : i === current + 1 ? 'next' : 'later'
          return (
            <div
              key={i}
              ref={(el) => {
                pageRefs.current[i] = el
              }}
              data-book-page={i}
              data-state={state}
              data-moving={moving === i ? 'true' : undefined}
              role="group"
              aria-roledescription="page"
              aria-label={`${titles[i] ?? `Page ${i + 1}`} (${i + 1} of ${total})`}
              aria-hidden={i !== current}
              // Earlier pages sit on top of later ones, like a closed book.
              style={{ zIndex: total - i }}
              className="book-page absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain"
            >
              {page}
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <button
        type="button"
        onClick={() => goTo(current - 1)}
        disabled={current === 0}
        aria-label="Previous page"
        className="book-arrow left-2 md:left-4"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => goTo(current + 1)}
        disabled={current === total - 1}
        aria-label="Next page"
        className="book-arrow right-2 md:right-4"
      >
        ›
      </button>

      {/* Folio + table of contents */}
      <div className="absolute bottom-4 left-3 z-[200] md:bottom-6 md:left-6">
        <button
          type="button"
          onClick={() => setPickerOpen((o) => !o)}
          aria-expanded={pickerOpen}
          aria-label={`Contents. Page ${current + 1} of ${total}: ${titles[current]}`}
          className="group flex items-baseline gap-3 rounded-full border border-[color:var(--gold-hair)] bg-[rgba(255,253,248,0.88)] px-4 py-2 shadow-[0_18px_30px_-22px_rgba(61,31,10,0.55)] backdrop-blur-md transition-colors hover:border-[color:var(--gold-line)]"
        >
          <span className="book-folio text-xl leading-none">{toRoman(current + 1)}</span>
          <span className="eyebrow hidden !text-[0.62rem] sm:inline">{titles[current]}</span>
          <span className="eyebrow !tracking-[0.18em] text-[color:var(--ink-soft)] sm:hidden">/ {toRoman(total)}</span>
        </button>
        {pickerOpen ? (
          <div className="absolute bottom-full left-0 mb-3 w-72 rounded-2xl border border-[color:var(--gold-hair)] bg-[color:var(--paper)] px-5 pb-4 pt-5 shadow-[0_40px_80px_-40px_rgba(61,31,10,0.55)]">
            <p className="book-folio text-center text-lg tracking-[0.3em]">CONTENTS</p>
            <div className="ornament my-2 text-[0.6rem]">◆</div>
            <ol>
              {titles.map((t, i) => (
                <li key={t}>
                  <button
                    type="button"
                    onClick={() => {
                      lockRef.current = false
                      goTo(i)
                    }}
                    aria-current={i === current ? 'page' : undefined}
                    className={`flex w-full items-baseline py-1.5 text-left text-sm transition-colors hover:text-[color:var(--gold-line)] ${
                      i === current ? 'font-semibold text-[color:var(--gold-line)]' : 'text-[color:var(--ink)]'
                    }`}
                  >
                    <span className="book-folio w-8 shrink-0 text-base text-inherit">{toRoman(i + 1)}</span>
                    <span>{t}</span>
                    <span className="toc-leader" aria-hidden />
                    <span className="book-folio text-sm text-[color:var(--ink-soft)]">{i + 1}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>

      {/* Reading progress hairline */}
      <div className="book-progress" aria-hidden>
        <span style={{ width: `${((current + 1) / total) * 100}%` }} />
      </div>
    </div>
  )
}
