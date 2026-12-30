'use client'

import { useEffect, useState, type ComponentType } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { IconArrowLeft, IconArrowRight, IconPlus } from '@tabler/icons-react'
import { Button, Go } from '@/components/yba/Button'
import { Close, PageHeader, SectionHead } from '@/components/yba/PageHeader'
import { ChainArt, PeersArt, SundaysArt, VideoArt } from '@/components/site/storyboard/curriculum-art'
import { StoryPanel } from '@/components/site/storyboard/panel'
import { PUBLISHED_LESSONS } from '@/lib/curriculum'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import styles from './curriculum.module.css'

const INCLUDES: { title: string; desc: string; Art: ComponentType }[] = [
  { title: 'Video lessons', desc: 'The curriculum is built around video lessons for high schoolers.', Art: VideoArt },
  { title: 'Starts with the basics', desc: 'The first lessons cover how blockchains work. No coding experience is required.', Art: ChainArt },
  { title: 'Made by students', desc: 'YBA students make the lessons for other students their age.', Art: PeersArt },
  { title: 'Weekly Sunday meetings', desc: 'We meet every Sunday. The calendar below lists the 2026 dates.', Art: SundaysArt },
]

const FAQS = [
  { q: 'Who is YBA for?', a: 'YBA is for high school students in grades 9–12 who are curious about blockchain. No technical background is required.' },
  { q: 'Is there a cost to participate?', a: 'No. YBA is free to join, with support from partner sponsorships and grants.' },
  { q: 'Do I need to know how to code?', a: 'No coding experience is required.' },
  { q: 'What happens after I apply?', a: 'We will contact you with meeting details and event updates. Our current meetings are on Sundays.' },
]

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const YEAR = 2026
const FIRST_MONTH = 4 // May
const LAST_MONTH = 11 // December
const MEETING_START = new Date(YEAR, 4, 31) // May 31, 2026

// Every Sunday from May 31 through December 2026.
const MEETINGS: Date[] = []
for (let d = new Date(MEETING_START); d.getFullYear() === YEAR; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7)) MEETINGS.push(d)

const longDate = (date: Date) => date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
const rowDate = (date: Date) => date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

function MonthGrid({ month, today }: { month: number; today: Date | null }) {
  const offset = new Date(YEAR, month, 1).getDay()
  const days = new Date(YEAR, month + 1, 0).getDate()
  const cells: (number | null)[] = [...Array<null>(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)
  const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7))

  return <table className={styles.monthGrid} aria-labelledby="calendar-month">
    <thead>
      <tr>{WEEKDAYS.map(day => <th key={day} scope="col"><abbr title={day}>{day.slice(0, 3)}</abbr></th>)}</tr>
    </thead>
    <tbody>
      {weeks.map((week, w) => <tr key={w}>
        {week.map((day, i) => {
          if (day === null) return <td key={`blank-${i}`} />
          const date = new Date(YEAR, month, day)
          const meeting = date >= MEETING_START && date.getDay() === 0
          const isToday = !!today && sameDay(date, today)
          const label = meeting ? `${longDate(date)}, YBA Weekly Meeting` : null
          return <td key={day} aria-current={isToday ? 'date' : undefined}>
            <span className={`${styles.dayNumber} ${meeting ? styles.meeting : ''} ${isToday ? styles.today : ''}`} aria-hidden={label ? true : undefined}>{day}</span>
            {label && <span className="sr-only">{label}</span>}
            {isToday && <span className="sr-only">, Today</span>}
          </td>
        })}
      </tr>)}
    </tbody>
  </table>
}

function Calendar() {
  // Set after hydration so the server and the first client render match.
  const [today, setToday] = useState<Date | null>(null)
  const [month, setMonth] = useState(FIRST_MONTH)
  useEffect(() => {
    const now = new Date()
    setToday(now)
    if (now.getFullYear() === YEAR && now.getMonth() >= FIRST_MONTH && now.getMonth() <= LAST_MONTH) setMonth(now.getMonth())
  }, [])

  const startOfToday = today && new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const upcoming = (startOfToday ? MEETINGS.filter(d => d >= startOfToday) : MEETINGS).slice(0, 4)

  return <section className="band band-grey" aria-labelledby="calendar-title">
    <div className={`wrap ${styles.calendar}`}>
      <div className={styles.calendarSide}>
        <h2 id="calendar-title" className="d3">Weekly Sunday meetings</h2>
        <p className="lede">This calendar shows our weekly Sunday meetings for 2026. We will share dates for other events as they are confirmed.</p>
        <p className="quiet">If Sundays do not work for you, <Link href="/contact" className="link">contact us</Link> to discuss scheduling.</p>
        <div className={styles.upcoming}>
          <h3 className="d4">Next meetings</h3>
          {upcoming.length > 0
            ? <ul className="rows">{upcoming.map(date => <li key={date.toISOString()}>{rowDate(date)}</li>)}</ul>
            : <p className="quiet">No meetings left in 2026.</p>}
        </div>
      </div>
      <div className={styles.month}>
        <div className={styles.monthHeader}>
          <h3 className="d3" id="calendar-month" aria-live="polite">{MONTHS[month]} {YEAR}</h3>
          <button type="button" aria-label="Previous month" disabled={month === FIRST_MONTH} onClick={() => setMonth(m => Math.max(FIRST_MONTH, m - 1))}><IconArrowLeft size={24} stroke={2.25} aria-hidden="true" /></button>
          <button type="button" aria-label="Next month" disabled={month === LAST_MONTH} onClick={() => setMonth(m => Math.min(LAST_MONTH, m + 1))}><IconArrowRight size={24} stroke={2.25} aria-hidden="true" /></button>
        </div>
        <MonthGrid month={month} today={today} />
        <p className={styles.legend}><span aria-hidden="true" />YBA weekly meeting</p>
      </div>
    </div>
  </section>
}

export function CurriculumView() {
  return <>
    <PageHeader figure="play" title="Learn blockchain with other students." lede={<>Explore {PUBLISHED_LESSONS.length} student-made videos, from how a blockchain works to how smart contracts get facts from the outside world. Try a short quiz after each lesson.</>}>
      <Button href="/curriculum/lessons">View all lessons</Button>
      <Button href={REGISTRATION_FORM_URL} variant="line">Join YBA</Button>
    </PageHeader>

    <section className="wrap" aria-label="Lessons">
      <ol className={styles.shelf}>
        {PUBLISHED_LESSONS.map(lesson => <li key={lesson.slug}>
          <Link href={`/curriculum/lessons#${lesson.slug}`}>
            <span className={styles.frame}><Image src={`/lessons/${lesson.slug}.webp`} alt="" width={1280} height={720} sizes="(max-width: 700px) 100vw, 50vw" /></span>
            <span className={styles.shelfTitle}><span className="d4" aria-hidden="true">{lesson.number}</span><span className="d4"><span className="sr-only">Lesson {lesson.number}: </span>{lesson.title}</span></span>
          </Link>
        </li>)}
      </ol>
    </section>

    <section className="wrap band" aria-labelledby="includes-title">
      <h2 id="includes-title" className="sr-only">What the curriculum includes</h2>
      <ul className={styles.includes}>
        {INCLUDES.map(({ title, desc, Art }) => <li key={title}>
          <StoryPanel><Art /></StoryPanel>
          <h3 className="d4">{title}</h3>
          <p className="quiet">{desc}</p>
        </li>)}
      </ul>
    </section>

    <Calendar />

    <section className="band" aria-labelledby="faq-title">
      <div className={`wrap ${styles.faq}`}>
        <SectionHead id="faq-title" title="Questions about joining YBA" />
        <div className={styles.faqList}>
          {FAQS.map(({ q, a }) => <details key={q}>
            <summary className="d4">{q}<IconPlus size={26} stroke={2.25} aria-hidden="true" /></summary>
            <p>{a}</p>
          </details>)}
        </div>
      </div>
    </section>

    <Close title="Learn it with students your age.">
      <Button href={REGISTRATION_FORM_URL}>Join YBA</Button>
      <Go href="/articles">Read student articles</Go>
    </Close>
  </>
}
