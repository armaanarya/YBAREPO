'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button, Go } from '@/components/yba/Button'
import { Close, PageHeader } from '@/components/yba/PageHeader'
import { ARTICLES, MEDIUM_PUB } from '@/lib/articles'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import { track } from '@/lib/track'
import styles from './articles.module.css'

export function ArticlesView() {
  const [featured, ...others] = [...ARTICLES].sort((a, b) => b.dateISO.localeCompare(a.dateISO))
  const open = (slug: string) => () => track('button_click', 'articles', { button: 'article_open', slug })
  return <>
    <PageHeader figure="lines" title="Articles by YBA students" lede="Student-written introductions to blockchain, Bitcoin, Ethereum, smart contracts and stablecoins. Each article is also on Medium.">
      <Go href={MEDIUM_PUB} external onClick={() => track('button_click', 'articles', { button: 'medium_publication' })}>Visit our Medium publication</Go>
    </PageHeader>
    <section className={`wrap ${styles.index}`} aria-label="All articles">
      <Link href={`/articles/${featured.slug}`} className={styles.featured} onClick={open(featured.slug)}>
        <span className={styles.featuredImage}><Image src={featured.image} alt="" width={featured.imageW} height={featured.imageH} priority className="grey-photo" sizes="(max-width: 1000px) 100vw, 58vw" /></span>
        <div className={styles.featuredText}>
          <h2 className="d3">{featured.title}</h2>
          <p className="lede">{featured.excerpt}</p>
          <p className="quiet">{featured.author}, {featured.date}</p>
        </div>
      </Link>
      <ul className="rows">
        {others.map(a => <li key={a.slug}>
          <Link href={`/articles/${a.slug}`} className={styles.row} onClick={open(a.slug)}>
            <span className={styles.thumb}><Image src={a.image} alt="" width={a.imageW} height={a.imageH} className="grey-photo" sizes="240px" /></span>
            <div className={styles.rowText}><h2 className="d4">{a.title}</h2><span className="quiet">{a.excerpt}</span></div>
            <span className={`quiet ${styles.meta}`}>{a.author}<br />{a.date}</span>
          </Link>
        </li>)}
      </ul>
    </section>
    <Close title="Rather watch than read?"><Button href="/curriculum/lessons">Watch the lessons</Button><Go href={REGISTRATION_FORM_URL}>Join YBA</Go></Close>
  </>
}
