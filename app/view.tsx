'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { IconPlayerPlayFilled } from '@tabler/icons-react'
import { Bars, type BarsHandle } from '@/components/yba/Bars'
import { Button, Go } from '@/components/yba/Button'
import { Close, SectionHead } from '@/components/yba/PageHeader'
import type { FigureName } from '@/lib/bars'
import { PUBLISHED_LESSONS } from '@/lib/curriculum'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import { track } from '@/lib/track'
import styles from './home.module.css'

const PILLARS: { title: string; text: string; figure: FigureName }[] = [
  { title: 'Blockchain basics', text: 'Learn how a shared transaction record works, why past entries are hard to change, and what decentralization means.', figure: 'chain' },
  { title: 'Blockchain in use', text: 'Study blockchain uses in finance, digital identity, and supply chains, including where the technology falls short.', figure: 'barcode' },
  { title: 'Student projects', text: 'Work on projects with other students and hear from people building in blockchain.', figure: 'wall' },
]
const TOPICS = ['Capital Markets', 'Digital Identity', 'CBDCs', 'Supply Chain', 'Healthcare', 'Media', 'DeFi', 'Stablecoins', 'Web3', 'NFTs']

function Hero() {
  const bars = useRef<BarsHandle>(null)
  return <section id="hero" className={styles.hero} aria-labelledby="home-title">
    <div className={`wrap ${styles.heroInner}`}>
      <button type="button" className={styles.heroMark} onClick={() => bars.current?.burst()} aria-label="Play the YBA logo animation">
        <Bars ref={bars} figure="mark" from="loose" interactive />
      </button>
      <h1 id="home-title" className={`d1 ${styles.heroTitle}`}>Learn blockchain. <span>Build with other students.</span></h1>
      <div className={styles.heroFoot}>
        <p className="lede">YBA is a student-led community for high schoolers curious about blockchain. Learn the basics together, work on projects, and meet people in the field.</p>
        <div className={styles.heroActions}>
          <Button href={REGISTRATION_FORM_URL} onClick={() => track('button_click', 'home', { button: 'join_hero' })}>Join YBA</Button>
          <Button href={`/curriculum/lessons#${PUBLISHED_LESSONS[0].slug}`} variant="line" onClick={() => track('button_click', 'home', { button: 'curriculum_preview' })}>Watch lesson 1</Button>
        </div>
      </div>
    </div>
  </section>
}

/** One stage, three ideas: the bars rebuild themselves as each step reaches the middle of the screen. */
function Pillars() {
  const steps = useRef<(HTMLLIElement | null)[]>([])
  const [active, setActive] = useState(0)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
    }, { rootMargin: '-50% 0px -49% 0px' })
    steps.current.forEach(step => step && observer.observe(step))
    return () => observer.disconnect()
  }, [])

  return <section className={`band-grey ${styles.pillars}`} aria-labelledby="pillars-title">
    <div className={`wrap ${styles.pillarsGrid}`}>
      <div className={styles.stage}><Bars figure={PILLARS[active].figure} interactive className={styles.stageBars} /></div>
      <div>
        <h2 id="pillars-title" className={`d3 ${styles.pillarsTitle}`}>Learn. Apply. Build.</h2>
        <ol>
          {PILLARS.map((pillar, i) => <li key={pillar.title} data-step={i} ref={el => { steps.current[i] = el }} className={styles.step} data-active={i === active}>
            <h3 className="d3">{pillar.title}</h3>
            <p className="lede">{pillar.text}</p>
            {i === 2 && <Go href="/about#goals">See our goals</Go>}
          </li>)}
        </ol>
      </div>
    </div>
  </section>
}

/** The list drives the picture: point at or focus a lesson to see its frame. */
function Lessons() {
  const [shown, setShown] = useState(0)
  const lesson = PUBLISHED_LESSONS[shown]
  const open = () => track('button_click', 'home', { button: 'curriculum_preview' })
  return <section className="band" aria-labelledby="lessons-title">
    <div className="wrap">
      <SectionHead id="lessons-title" title="Learn blockchain with other students.">
        <p className="lede">Start with “What is blockchain?” or pick a topic that interests you. Each video comes with a short quiz.</p>
      </SectionHead>
      <div className={styles.lessons}>
        <Link href={`/curriculum/lessons#${lesson.slug}`} className={styles.screen} onClick={open} aria-label={`Watch lesson ${lesson.number}: ${lesson.title}`}>
          {PUBLISHED_LESSONS.map((item, i) => <Image key={item.slug} src={`/lessons/${item.slug}.webp`} alt="" width={1280} height={720} sizes="(max-width: 1000px) 100vw, 56vw" data-shown={i === shown} loading={i === 0 ? 'eager' : 'lazy'} />)}
          <span className={styles.playChip}><IconPlayerPlayFilled size={22} aria-hidden="true" />Lesson {lesson.number}</span>
        </Link>
        <ol className={`rows ${styles.lessonList}`}>
          {PUBLISHED_LESSONS.map((item, i) => <li key={item.slug}>
            <Link href={`/curriculum/lessons#${item.slug}`} onPointerEnter={() => setShown(i)} onFocus={() => setShown(i)} onClick={open} data-shown={i === shown}>
              <span className={styles.lessonNumber}>{item.number}</span><span>{item.title}</span>
            </Link>
          </li>)}
        </ol>
      </div>
      <Go href="/curriculum" className={styles.after}>See the curriculum</Go>
    </div>
  </section>
}

export function HomeView() {
  return <>
    <Hero />
    <Pillars />
    <Lessons />

    <section className={`wrap ${styles.events}`} aria-label="Events">
      <article className={styles.event}>
        <Bars figure="code" interactive className={styles.eventBars} />
        <h2 className="d3">YBA Hackathon Series</h2>
        <p className="lede">Team up with students from other schools, then share your work with industry judges for feedback.</p>
        <Go href="/hackathon">See the hackathon</Go>
      </article>
      <article className={styles.event}>
        <h2 className="d3">Hear from people building in blockchain.</h2>
        <p className="lede">Our planned Guest Speaker Series will give members a chance to ask blockchain developers and founders about their work and how they got started.</p>
      </article>
    </section>

    <section className="band band-grey" aria-labelledby="topics-title">
      <div className="wrap">
        <SectionHead id="topics-title" title="Industries we study" />
        <ul className={styles.topics}>{TOPICS.map(topic => <li key={topic}>{topic}</li>)}</ul>
      </div>
    </section>

    <section className={`wrap ${styles.schools}`} aria-labelledby="schools-title">
      <h2 id="schools-title" className="d3">Teachers, schools and sponsors</h2>
      <ul className="rows">
        <li><Link href="/institutions" className={styles.schoolRow}><span className="d4">Partners and sponsors</span><span className="quiet">Who works with YBA and sponsors YBA HACKS</span></Link></li>
        <li><Link href="/newsletters" className={styles.schoolRow}><span className="d4">The YBA Monthly Update</span><span className="quiet">Read the October 2026 issue</span></Link></li>
        <li><Link href="/articles" className={styles.schoolRow}><span className="d4">Articles by YBA students</span><span className="quiet">Introductions to blockchain, Bitcoin, Ethereum, smart contracts and stablecoins</span></Link></li>
      </ul>
    </section>

    <Close title="Come learn blockchain with students your age."><Button href={REGISTRATION_FORM_URL}>Join YBA</Button></Close>
  </>
}
