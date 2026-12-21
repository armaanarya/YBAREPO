import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react'
import { Button, Go } from '@/components/yba/Button'
import { Close, PageHeader } from '@/components/yba/PageHeader'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import styles from './contact.module.css'

const CONTACT_METHODS = [
  { label: 'Email', value: 'armaanarya100@gmail.com', href: 'mailto:armaanarya100@gmail.com', cta: 'Send a message' },
  { label: 'Phone', value: '(408) 603-4164', href: 'tel:+14086034164', cta: 'Give us a call' },
  { label: 'Instagram', value: '@yba.net9', href: 'https://www.instagram.com/yba.net9?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr', cta: 'Follow us' },
  { label: 'TikTok', value: '@yba.official', href: 'https://www.tiktok.com/@yba.official?_r=1&_t=ZT-95eKaLZHeYg', cta: 'Follow us' },
  { label: 'Donation page', value: 'Support our mission', href: 'https://hcb.hackclub.com/donations/start/youth-blockchain-association', cta: 'Donate now' },
  { label: 'Our links', value: 'lnk.bio/theyba', href: 'https://lnk.bio/theyba', cta: 'See all links' },
]

export function ContactView() {
  return <>
    <PageHeader figure="envelope" title="Get in touch" lede="Ask about membership or events. Email us for partnerships and sponsorships." />
    <section className={`wrap ${styles.methods}`} aria-label="Contact methods">
      <ul className="rows">
        {CONTACT_METHODS.map(m => {
          const external = m.href.startsWith('http')
          const Icon = external ? IconArrowUpRight : IconArrowRight
          return <li key={m.label}>
            <a href={m.href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} aria-label={`${m.label}: ${m.value}. ${m.cta}${external ? ' (opens in a new tab)' : ''}`}>
              <span className={styles.label}>{m.label}</span>
              <span className={`d3 ${styles.value}`}>{m.value}</span>
              <span className={styles.cta}>{m.cta}<Icon size={24} stroke={2.25} aria-hidden="true" /></span>
            </a>
          </li>
        })}
      </ul>
      <p className="quiet">We typically respond within 24–48 hours.</p>
    </section>
    <Close title="Come learn blockchain with students your age.">
      <Button href={REGISTRATION_FORM_URL}>Join YBA</Button>
      <Go href="/curriculum/lessons">Watch the lessons</Go>
    </Close>
  </>
}
