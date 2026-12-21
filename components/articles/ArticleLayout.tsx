'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { Button, Go } from '@/components/yba/Button'
import { ReadingLayout } from '@/components/yba/ReadingLayout'
import styles from '@/components/yba/reading.module.css'
import { ARTICLES, MEDIUM_PUB } from '@/lib/articles'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import { track } from '@/lib/track'

export function ArticleLayout({ slug, lede, children }: { slug: string; lede?: ReactNode; children: ReactNode }) {
  const article = ARTICLES.find(a => a.slug === slug)!
  const related = [...ARTICLES].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).filter(a => a.slug !== slug).slice(0, 2)
  return <ReadingLayout
    back={{ href: '/articles', label: 'All articles', onClick: () => track('button_click', 'articles', { button: 'back_to_articles' }) }}
    title={article.title}
    byline={<>By {article.author}<br />Youth Blockchain Association<br />{article.date}</>}
    lede={lede}
    actions={<Go href={MEDIUM_PUB} external onClick={() => track('button_click', 'articles', { button: 'medium_publication' })}>Visit our Medium publication</Go>}
    after={<section aria-labelledby="keep-reading">
      <h2 id="keep-reading" className="d3">Keep reading</h2>
      <ul className={`rows ${styles.related}`}>{related.map(a => <li key={a.slug}><Link href={`/articles/${a.slug}`} onClick={() => track('button_click', 'articles', { button: 'article_open', slug: a.slug })}><span className="d4">{a.title}</span><span className="quiet">{a.author}, {a.date}</span></Link></li>)}</ul>
      <Button href={REGISTRATION_FORM_URL} external>Join YBA <span className="sr-only">(opens in a new tab)</span></Button>
    </section>}
  >{children}</ReadingLayout>
}
