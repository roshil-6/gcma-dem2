import Link from 'next/link'

export default function ContactFloatButton() {
  return (
    <Link
      href="/contact#get-in-touch-form"
      className="float-contact flex max-w-[11rem] flex-col rounded-2xl border border-gold-metallic/45 bg-[#f9f2e7]/95 px-4 py-3 shadow-lg backdrop-blur-md transition-transform hover:scale-[1.02] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-metallic"
      aria-label="Contact us — open the get in touch form"
    >
      <span className="font-display text-base font-semibold leading-tight text-[color:var(--espresso)] md:text-lg">Contact us</span>
      <span className="mt-0.5 eyebrow !text-[0.58rem] !tracking-[0.2em] leading-snug">
        Get in touch
      </span>
    </Link>
  )
}
