'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import HeroMobileParticles from '@/components/HeroMobileParticles'
import HeroPathButtons from '@/components/HeroPathButtons'

const desktopHeroImageCandidates = [
  '/home/gcma-hero-white.jpg?v=11',
  '/home/gcma-hero-poster-first-green.png',
  '/home/gcma-hero-poster-first.jpg',
  '/home/gcma-hero-banner.jpg?v=3',
  '/home/gcma-hero-poster.jpg?v=2',
  '/logo_statue.png',
  '/home/belief-statement.jpg',
  '/hero-background.jpeg',
]

const mobileHeroImageCandidates = [
  '/home/gcma-hero-white.jpg?v=11',
  '/home/gcma-hero-poster-first-green.png',
  '/home/gcma-hero-poster-first.jpg',
  '/home/gcma-hero-banner.jpg?v=3',
  '/home/gcma-hero-green-statue-cropped.jpg?v=10',
  '/logo_statue.png',
  '/home/gcma-hero-latest.png',
  '/hero-background.jpeg',
  '/home/belief-statement.jpg',
]


export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [desktopHeroImageIndex, setDesktopHeroImageIndex] = useState(0)
  const [mobileHeroImageIndex, setMobileHeroImageIndex] = useState(0)

  const desktopHeroImage = desktopHeroImageCandidates[desktopHeroImageIndex]
  const mobileHeroImage = mobileHeroImageCandidates[mobileHeroImageIndex]
  const hasDesktopHeroImage = desktopHeroImageIndex < desktopHeroImageCandidates.length
  const hasMobileHeroImage = mobileHeroImageIndex < mobileHeroImageCandidates.length
  const hasHeroImage = hasDesktopHeroImage || hasMobileHeroImage

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-reveal')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])


  return (
    <section
      ref={heroRef}
      className="relative z-10 min-h-[100dvh] overflow-x-hidden md:overflow-visible hero-background md:h-full md:min-h-full"
    >

      {hasHeroImage ? (
        <>
          {/* Desktop: hero image covering full viewport and blended with theme backgrounds */}
          <div className="absolute inset-0 z-0 hidden overflow-hidden md:block">
            <div className="absolute inset-0 bg-[#ffffff]" aria-hidden />
            <HeroMobileParticles className="z-[12]" />



            {/* Desktop Hero Text Content (overlay - visually hidden but preserved for SEO and screen readers) */}
            <div className="sr-only pointer-events-none" aria-hidden="false">
              <div className="w-full max-w-2xl xl:max-w-3xl text-center hero-desktop-text-wrapper">
                <div className="space-y-4">
                  <h2 className="text-7xl lg:text-8xl xl:text-9xl font-bold tracking-widest font-display text-gold-bright hero-text-title">
                    GCMA
                  </h2>
                  
                  {/* Elegant horizontal gold line */}
                  <div className="flex items-center justify-center py-2">
                    <div className="h-[2px] w-48 bg-gradient-to-r from-transparent via-[#ffd97d]/85 to-transparent" />
                  </div>

                  <p className="text-sm sm:text-base lg:text-lg font-bold tracking-[0.25em] font-sans text-gold-metallic uppercase leading-relaxed max-w-xl mx-auto hero-text-sub">
                    Global Council for Migration Awareness and Social Welfare
                  </p>
                  
                  {/* Elegant horizontal gold line */}
                  <div className="flex items-center justify-center py-2">
                    <div className="h-[2px] w-48 bg-gradient-to-r from-transparent via-[#ffd97d]/85 to-transparent" />
                  </div>
                </div>

                <div className="mt-8 max-w-3xl mx-auto">
                  <p className="text-xl sm:text-2xl lg:text-3xl italic font-display text-gold/95 leading-relaxed hero-text-quote">
                    &ldquo;Human rights are a duty, not a choice. If you can smile while the world cries, you&rsquo;ve forgotten your humanity.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* First screen: poster, the two buttons, free vs paid side by side, then the news */}
            <div className="relative z-20 flex h-full flex-col items-center pt-[4.5rem]">
              <img
                src={desktopHeroImage}
                alt="GCMA Hero"
                className="min-h-0 w-[82%] flex-1 object-contain px-6"
                style={{ objectPosition: 'center center' }}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => {
                  setDesktopHeroImageIndex((current) => current + 1)
                }}
              />
              <div className="mb-6 mt-3 w-full max-w-2xl px-6">
                <HeroPathButtons direction="up" />
              </div>
            </div>
          </div>

          <div className="relative flex flex-col md:hidden">
          {/* Top section: Full-width GCMA banner, clears fixed nav */}
            <div className="relative bg-[#ffffff]" style={{ paddingTop: '60px' }}>
              <img
                src={mobileHeroImage}
                alt="GCMA hero poster"
                className="w-full block"
                style={{ objectFit: 'contain', objectPosition: 'center', width: '100%', height: '180px' }}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => {
                  setMobileHeroImageIndex((current) => current + 1)
                }}
              />
              <HeroMobileParticles className="z-[2]" />
            </div>

            {/* Bottom section: Theme-aware background and text colors */}
            <div className="px-6 pb-6 pt-6 mobile-hero-text-container">
              <div className="mx-auto max-w-md space-y-4 text-center">
                <h2 className="text-4xl font-extrabold tracking-widest mobile-hero-title">
                  GCMA
                </h2>
                <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mobile-hero-subtitle">
                  Global Council for Migration Awareness & Social Welfare
                </p>
                <p className="text-base sm:text-lg italic leading-relaxed mobile-hero-quote">
                  &ldquo;Human rights are a duty, not a choice. If you can smile while the world cries, you&rsquo;ve forgotten your humanity.&rdquo;
                </p>
                <p className="text-sm sm:text-base leading-relaxed mobile-hero-desc">
                  Justice, protection, and ethical guidance for students, nurses, families, and skilled professionals
                  planning life abroad.
                </p>
                
                <div className="pt-4">
                  <HeroPathButtons direction="down" />
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="flex min-h-screen items-center justify-center px-4">
          <Link href="/services" className="btn-gold px-8 py-4 text-lg">
            Get Started
          </Link>
        </div>
      )}
    </section>
  )
}
