import type { MetadataRoute } from 'next'
import { NAV_LINKS } from '@/lib/site-nav'
import { ARTICLES } from '@/lib/articles'
import { QUIZ_LESSONS } from '@/lib/curriculum'

export const dynamic = 'force-static'

const BASE = 'https://joinyba.org'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...NAV_LINKS.map(l => l.href), '/curriculum/lessons', '/newsletters/october-2026', ...QUIZ_LESSONS.map(l => `/curriculum/quizzes/${l.slug}`)].map(href => ({
    url: `${BASE}${href === '/' ? '' : href}`,
    changeFrequency: 'monthly' as const,
    priority: href === '/' ? 1 : 0.8,
  }))

  const articles = ARTICLES.map(a => ({
    url: `${BASE}/articles/${a.slug}`,
    lastModified: new Date(a.dateISO),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  return [...pages, ...articles]
}
