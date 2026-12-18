import { IconArrowRight } from '@tabler/icons-react'

const CONTACT_METHODS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-10 7L2 7"/>
      </svg>
    ),
    label: 'Email',
    value: 'armaanarya100@gmail.com',
    href: 'mailto:armaanarya100@gmail.com',
    cta: 'Send a message',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.64 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.55 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: '(408) 603-4164',
    href: 'tel:+14086034164',
    cta: 'Give us a call',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="5"/>
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
    label: 'Instagram',
    value: '@yba.net9',
    href: 'https://www.instagram.com/yba.net9?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr',
    cta: 'Follow us',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
      </svg>
    ),
    label: 'TikTok',
    value: '@yba.official',
    href: 'https://www.tiktok.com/@yba.official?_r=1&_t=ZT-95eKaLZHeYg',
    cta: 'Follow us',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      </svg>
    ),
    label: 'Donation Page',
    value: 'Support our mission',
    href: 'https://hcb.hackclub.com/donations/start/youth-blockchain-association',
    cta: 'Donate now',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    ),
    label: 'Our Links',
    value: 'lnk.bio/theyba',
    href: 'https://lnk.bio/theyba',
    cta: 'See all links',
  },
]

export function ContactView() {
  return (
    <section
      aria-label="Contact methods"
      className="mx-auto max-w-5xl px-4 pb-10 pt-[4.5rem] font-inter text-yba-dark sm:px-8 sm:py-28"
    >
      <h1 className="font-manrope text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Get in touch
      </h1>
      <p className="mt-1 text-sm leading-5 text-white/70 sm:mt-3 sm:text-lg">
        Ask about membership or events. Email us for partnerships and sponsorships.
      </p>

      <ul className="mt-4 grid gap-1.5 min-[360px]:gap-2 sm:mt-8 sm:gap-4 md:grid-cols-2">
        {CONTACT_METHODS.map(m => (
          <li key={m.label}>
            <a
              href={m.href}
              target={m.href.startsWith('http') ? '_blank' : undefined}
              rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={`${m.label}: ${m.value}`}
              className="group flex h-full items-center gap-2 rounded-xl border border-yba-border bg-yba-surface px-3 py-2 min-[360px]:gap-3 min-[360px]:py-2.5 hover:border-white/30 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yba-dark sm:rounded-2xl sm:p-4 lg:gap-4 lg:p-5"
            >
              <span className="shrink-0 sm:grid sm:size-11 sm:place-items-center sm:rounded-xl sm:bg-yba-chip">
                {m.icon}
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-2 text-xs leading-4 text-white/70 sm:text-sm">
                  <span className="font-semibold">{m.label}</span>
                  <span className="group-hover:underline">{m.cta}</span>
                </span>
                <span className="block font-manrope text-sm font-bold leading-5 [overflow-wrap:anywhere] min-[360px]:text-[0.9375rem] sm:mt-1 sm:text-base lg:text-lg">
                  {m.value}
                </span>
              </span>
              <IconArrowRight aria-hidden size={18} className="ml-auto shrink-0 text-white/70 group-hover:text-white" />
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm text-white/70 sm:mt-6 sm:text-base">
        We typically respond within 24–48 hours.
      </p>
    </section>
  )
}
