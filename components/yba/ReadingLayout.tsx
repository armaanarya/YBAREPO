'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { IconArrowLeft } from '@tabler/icons-react'
import styles from './reading.module.css'

export function ReadingLayout({ back, title, byline, lede, actions, children, after }: {
  back: { href: string; label: string; onClick?: () => void }; title: string; byline?: ReactNode; lede?: ReactNode; actions?: ReactNode; children: ReactNode; after?: ReactNode
}) {
  return <div className={`wrap ${styles.layout}`}>
    <header className={styles.head}>
      <Link className={styles.back} href={back.href} onClick={back.onClick}><IconArrowLeft size={22} stroke={2.25} aria-hidden="true" /><span>{back.label}</span></Link>
      <h1 className="d2">{title}</h1>
    </header>
    <div className={styles.columns}>
      <aside className={styles.side}>{byline && <p>{byline}</p>}{actions}</aside>
      <div className={styles.main}>
        <article className={styles.prose}>{lede && <div className={styles.lede}>{lede}</div>}{children}</article>
        {after && <div className={styles.after}>{after}</div>}
      </div>
    </div>
  </div>
}
