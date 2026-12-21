'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useState } from 'react'
import { NAV_LINKS } from '@/lib/site-nav'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import { Button } from './Button'
import { Mark } from './Mark'
import { Sheet } from './Sheet'
import styles from './chrome.module.css'

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const current = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href)) ? 'page' as const : undefined

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1100px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return <>
    <header className={styles.bar}>
      <nav aria-label="Main" className={`wrap ${styles.barInner}`}>
        <Link href="/" aria-label="YBA home" className={styles.brand}><Mark /><span>YBA</span></Link>
        <ul className={styles.links}>
          {NAV_LINKS.filter(link => link.href !== '/').map(link => <li key={link.href}>
            <Link href={link.href} aria-current={current(link.href)} className={styles.link}>{link.label}</Link>
          </li>)}
        </ul>
        <Button href={REGISTRATION_FORM_URL} className={styles.join}>Join YBA</Button>
        <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(true)}>Menu</button>
      </nav>
    </header>
    <Sheet open={open} onClose={() => setOpen(false)} label="Site menu" id={menuId}>
      <div className={styles.sheetTop}>
        <Link href="/" aria-label="YBA home" className={styles.brand} onClick={() => setOpen(false)}><Mark /><span>YBA</span></Link>
        <button type="button" className={styles.menuButton} onClick={() => setOpen(false)}>Close</button>
      </div>
      <nav aria-label="Main">
        <ul className={styles.sheetLinks}>
          {NAV_LINKS.map(link => <li key={link.href}>
            <Link href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)}>{link.label}</Link>
          </li>)}
        </ul>
      </nav>
      <Button href={REGISTRATION_FORM_URL} onClick={() => setOpen(false)}>Join YBA</Button>
    </Sheet>
  </>
}
