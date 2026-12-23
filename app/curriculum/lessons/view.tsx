'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { IconArrowLeft, IconArrowRight, IconPlayerPlayFilled } from '@tabler/icons-react'
import { Button, Go } from '@/components/yba/Button'
import { Close } from '@/components/yba/PageHeader'
import { PUBLISHED_LESSONS, QUIZ_LESSONS, type Lesson } from '@/lib/curriculum'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import styles from '../curriculum.module.css'

type Tab = 'videos' | 'quizzes'

const TABS: { id: Tab; label: string }[] = [
  { id: 'videos', label: `Videos (${PUBLISHED_LESSONS.length})` },
  { id: 'quizzes', label: `Quizzes (${QUIZ_LESSONS.length})` },
]

/** Shows the lesson's own artwork; YouTube only loads once someone presses play. */
function Player({ lesson }: { lesson: Lesson }) {
  const [playing, setPlaying] = useState(false)
  if (playing) return <div className={styles.player}>
    <iframe
      autoFocus
      src={`https://www.youtube.com/embed/${lesson.youtubeId}?autoplay=1`}
      title={`Lesson ${lesson.number}: ${lesson.title}`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </div>
  return <button type="button" className={styles.player} onClick={() => setPlaying(true)} aria-label={`Play lesson ${lesson.number}: ${lesson.title}`}>
    <Image src={`/lessons/${lesson.slug}.webp`} alt="" width={1280} height={720} sizes="(max-width: 1000px) 100vw, 66vw" />
    <span className={`d4 ${styles.playChip}`}><IconPlayerPlayFilled size={24} aria-hidden="true" />Play</span>
  </button>
}

function VideosPanel() {
  // Direct links can arrive before the Suspense boundary mounts and the route scroll resets.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target?.closest('#panel-videos')) return
    const frame = requestAnimationFrame(() => {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return <div className={styles.videos}>
    <nav id="lesson-list" aria-label="Video lessons" tabIndex={-1} className={styles.index}>
      <ol className="rows">
        {PUBLISHED_LESSONS.map(lesson => <li key={lesson.slug}>
          <a href={`#${lesson.slug}`}><span><span className="sr-only">Lesson </span>{lesson.number}</span><span>{lesson.title}</span></a>
        </li>)}
      </ol>
    </nav>
    <div>
      {PUBLISHED_LESSONS.map(lesson => <article key={lesson.slug} id={lesson.slug} tabIndex={-1} className={styles.lesson}>
        <h2 className="d3"><span><span className="sr-only">Lesson </span>{lesson.number}</span><span>{lesson.title}</span></h2>
        <Player lesson={lesson} />
        <div className={styles.lessonActions}>
          <Button href={`/curriculum/quizzes/${lesson.slug}`}>Take the lesson {lesson.number} quiz</Button>
          <Go href={`https://www.youtube.com/watch?v=${lesson.youtubeId}`} external>Watch on YouTube</Go>
        </div>
      </article>)}
    </div>
  </div>
}

function QuizzesPanel() {
  return <ul className={`rows ${styles.quizList}`}>
    {QUIZ_LESSONS.map(lesson => <li key={lesson.slug}>
      <Link href={`/curriculum/quizzes/${lesson.slug}`}>
        <span className="d4"><span className="sr-only">Lesson </span>{lesson.number}</span>
        <h2 className="d4">{lesson.title}</h2>
        <span>{lesson.quiz.length} questions, about 2 minutes<IconArrowRight size={24} stroke={2.25} aria-hidden="true" /></span>
      </Link>
    </li>)}
  </ul>
}

export function LessonsView() {
  const pathname = usePathname()
  const params = useSearchParams()
  const tab: Tab = params.get('tab') === 'quizzes' ? 'quizzes' : 'videos'
  // Tabs change client state only. Keep query links without requesting a new page payload.
  const setTab = (next: Tab) => window.history.replaceState(null, '', next === 'videos' ? pathname : `${pathname}?tab=${next}`)

  return <>
    <section className={`wrap ${styles.lessonsPage}`}>
      <header className={styles.lessonsHead}>
        <Link href="/curriculum" className={styles.back}><IconArrowLeft size={22} stroke={2.25} aria-hidden="true" /><span>Curriculum overview</span></Link>
        <h1 className="d2">All lessons</h1>
        <p className="lede">We add new video lessons regularly. <a href={REGISTRATION_FORM_URL} className="link">Join YBA</a> to keep up with new videos and YBA news.</p>
        <div role="tablist" aria-label="Lesson content" className={styles.tabs} onKeyDown={event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          const next: Tab = tab === 'videos' ? 'quizzes' : 'videos'
          setTab(next)
          document.getElementById(`tab-${next}`)?.focus()
        }}>
          {TABS.map(({ id, label }) => <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={id === tab} aria-controls={`panel-${id}`} tabIndex={id === tab ? 0 : -1} onClick={() => setTab(id)} className="d4">{label}</button>)}
        </div>
      </header>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>{tab === 'videos' ? <VideosPanel /> : <QuizzesPanel />}</div>
    </section>
    <Close title="Learn it with students your age."><Button href={REGISTRATION_FORM_URL}>Join YBA</Button></Close>
  </>
}
