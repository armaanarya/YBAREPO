import Link from 'next/link'
import { NAV_LINKS } from '@/lib/site-nav'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import { Mark } from './Mark'
import styles from './chrome.module.css'

const SOCIAL = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@yba.official?_r=1&_t=ZT-95eKaLZHeYg', aria: 'YBA on TikTok, @yba.official (opens in a new tab)' },
  { label: 'Instagram', href: 'https://www.instagram.com/yba.net9?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr', aria: 'YBA on Instagram, yba.net9 (opens in a new tab)' },
]

export function Footer() {
  return <footer aria-label="Site footer" className={`on-ink ${styles.footer}`}>
    <div className={`wrap ${styles.footerInner}`}>
      <div className={styles.footerBrand}>
        <Link href="/" aria-label="YBA home" className={styles.brand}><Mark width={52} height={52} /></Link>
        <p className="d4">Blockchain learning,<br />led by students.</p>
      </div>
      <nav aria-label="Footer pages">
        <ul className={styles.footerPages}>{NAV_LINKS.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
      </nav>
      <nav aria-label="YBA on social media">
        <ul className={styles.footerSocial}>
          {SOCIAL.map(link => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.aria}>{link.label}</a></li>)}
          <li><a href={REGISTRATION_FORM_URL}>Join YBA</a></li>
        </ul>
      </nav>
      <p className={`small quiet ${styles.legal}`}>© 2026 Youth Blockchain Association. All rights reserved.</p>
    </div>
  </footer>
}
