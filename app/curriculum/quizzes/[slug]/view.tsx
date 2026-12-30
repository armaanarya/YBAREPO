'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { IconArrowLeft, IconCheck, IconX } from '@tabler/icons-react'
import { Button, Go } from '@/components/yba/Button'
import { QUIZ_LESSONS, type Lesson } from '@/lib/curriculum'
import styles from '../../curriculum.module.css'

const LETTERS = ['A', 'B', 'C', 'D']

function resultLine(score: number, total: number, hasVideo: boolean) {
  if (score === total) return 'Perfect score. You know this lesson.'
  if (score >= total - 1) return 'Nearly perfect. Nice work.'
  if (!hasVideo) return 'Good start. Read the explanations as you go, then try again.'
  if (score >= total / 2) return 'Good start. Rewatch the video to fill in the gaps.'
  return 'Give the video another watch, then try again.'
}

export function QuizView({ lesson }: { lesson: Lesson }) {
  const total = lesson.quiz.length
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [results, setResults] = useState<boolean[]>([])
  const done = results.length === total && picked === null

  const question = lesson.quiz[index]
  const answered = picked !== null

  const pick = useCallback((i: number) => {
    if (answered || done) return
    setPicked(i)
    setResults(r => [...r, i === question.answer])
  }, [answered, done, question])

  const next = useCallback(() => {
    if (!answered) return
    setPicked(null)
    if (index < total - 1) setIndex(index + 1)
  }, [answered, index, total])

  const restart = () => {
    setIndex(0)
    setPicked(null)
    setResults([])
  }

  // A–D (or 1–4) to answer, Enter to move on.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toUpperCase()
      const n = LETTERS.indexOf(k) >= 0 ? LETTERS.indexOf(k) : ['1', '2', '3', '4'].indexOf(k)
      if (n >= 0 && n < question.options.length) pick(n)
      // A focused button already turns Enter into a click; don't advance twice.
      else if (e.key === 'Enter' && answered && !(e.target instanceof HTMLButtonElement)) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pick, next, answered, question])

  // Focus management: the continue button takes focus once a question is answered
  // (as before); a new question or the result takes focus when it appears.
  const nextRef = useRef<HTMLDivElement>(null)
  const questionRef = useRef<HTMLHeadingElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const shown = useRef({ index, done })
  useEffect(() => {
    if (!answered) return
    // Bring the button into view only if it is off screen, so the answers stay visible.
    nextRef.current?.querySelector('button')?.focus({ preventScroll: true })
    nextRef.current?.scrollIntoView({ block: 'nearest' })
  }, [answered])
  useEffect(() => {
    if (shown.current.index === index && shown.current.done === done) return
    shown.current = { index, done }
    ;(done ? resultRef.current : questionRef.current)?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [index, done])

  const score = results.filter(Boolean).length
  const position = QUIZ_LESSONS.findIndex(l => l.slug === lesson.slug)
  const nextLesson = position >= 0 ? QUIZ_LESSONS[position + 1] : undefined

  return <div className={`wrap ${styles.quiz}`}>
    <Link className={styles.back} href="/curriculum/lessons?tab=quizzes"><IconArrowLeft size={22} stroke={2.25} aria-hidden="true" /><span>All quizzes</span></Link>
    <h1 className={`d4 ${styles.quizTitle}`}>Lesson {lesson.number} quiz: {lesson.title}</h1>

    <div className={styles.progress} role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={results.length} aria-valuetext={done ? `Finished, ${score} of ${total} correct` : `Question ${index + 1} of ${total}`}>
      {lesson.quiz.map((_, i) => <span key={i} className={i < results.length ? (results[i] ? styles.rightBar : styles.wrongBar) : i === index ? styles.nowBar : undefined} />)}
    </div>

    {done ? <div ref={resultRef} tabIndex={-1} role="status" className={styles.result}>
      <p className={styles.score}><span className="sr-only">Your score: </span>{score}/{total}</p>
      <p className="d3">{resultLine(score, total, Boolean(lesson.youtubeId))}</p>
      <div className={styles.lessonActions}>
        <Button onClick={restart}>Retake quiz</Button>
        {nextLesson
          ? <Button variant="line" href={nextLesson.youtubeId ? `/curriculum/lessons#${nextLesson.slug}` : `/curriculum/quizzes/${nextLesson.slug}`}>{nextLesson.youtubeId ? 'Next lesson' : 'Next quiz'}</Button>
          : <Button variant="line" href="/curriculum/lessons?tab=quizzes">Try another quiz</Button>}
        {lesson.youtubeId && <Go href={`https://www.youtube.com/watch?v=${lesson.youtubeId}`} external>Rewatch the video</Go>}
      </div>
      <p className="small quiet">Your score is not saved.</p>
    </div> : <>
      <p className={styles.count}>Question {index + 1} of {total}</p>
      <h2 id="quiz-q" ref={questionRef} tabIndex={-1} className={`d3 ${styles.question}`}>{question.q}</h2>
      <div role="group" aria-labelledby="quiz-q" className={styles.options}>
        {question.options.map((option, i) => {
          const right = answered && i === question.answer
          const wrong = answered && i === picked && !right
          return <button key={i} type="button" onClick={() => pick(i)} disabled={answered} aria-pressed={i === picked} className={`${styles.option} ${right ? styles.right : ''} ${wrong ? styles.wrong : ''}`}>
            <span aria-hidden="true">{LETTERS[i]}</span>
            <span className={styles.optionText}>{option}</span>
            {right && <span><IconCheck size={26} stroke={3} aria-hidden="true" /><span className="sr-only">Correct answer</span></span>}
            {wrong && <span><IconX size={26} stroke={3} aria-hidden="true" /><span className="sr-only">Your answer, incorrect</span></span>}
          </button>
        })}
      </div>
      {answered && <>
        <div role="status" className={styles.feedback}>
          <p className="d4">{picked === question.answer ? 'Correct.' : 'Not quite.'}</p>
          <p>{question.why}</p>
        </div>
        <div ref={nextRef} className={styles.nextUp}><Button onClick={next}>{index < total - 1 ? 'Next question' : 'See my score'}</Button></div>
      </>}
      <p className={`small quiet ${styles.tip}`}>Tip: press A–D to answer and Enter to continue.</p>
    </>}
  </div>
}
