import type { ComponentType } from 'react'
import { Button, Go } from '@/components/yba/Button'
import { Close, PageHeader } from '@/components/yba/PageHeader'
import { StoryPanel } from '@/components/site/storyboard/panel'
import { CareersArt, MeetArt, QAArt, SessionsArt } from '@/components/site/storyboard/speaker-art'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import styles from './page.module.css'

const steps = [
  ['Form a team', 'Team up with students from other schools to choose a problem to work on.'],
  ['Prototype or research', 'Spend 24 to 48 hours building a smart contract or decentralized app, or researching a blockchain question around your chosen problem.'],
  ['Present to judges', 'Share your prototype or research findings and get feedback from industry professionals.'],
]
const workshops = [
  ['How blockchain works', 'Learn how blocks link together and how computers check transactions.'],
  ['Real-world impact', 'Compare uses in finance, digital identity, and supply chains. Discuss what works and what does not.'],
  ['Hands-on building', 'Set up a wallet, explore a testnet, and write your first simple smart contract in a guided session.'],
]
const speakers: [string, string, ComponentType][] = [
  ['Direct Q&A', 'Put your own questions to the developers and founders doing the work.', QAArt],
  ['Explore careers', 'Hear how each speaker got started and where a career in blockchain can lead.', CareersArt],
  ['Meet guest speakers', 'Meet the people building blockchain projects and learn what their work involves.', MeetArt],
  ['Ten sessions in year one', 'Our goal is to host 10 guest speaker sessions in our first year.', SessionsArt],
]
/** Shown beside each heading, because nothing here has a date yet. */
function Soon() {
  return <p className={styles.soon}>Coming soon</p>
}

export function HackathonView() {
  return <>
    <PageHeader figure="code" title="Hackathons, workshops, and speakers" lede="We are planning events for high school students to build blockchain projects, explore research questions, and meet people working in the field.">
      <Button href={REGISTRATION_FORM_URL} external aria-label="Sign up for the YBA hackathon (opens in a new tab)">Sign up for the hackathon</Button>
    </PageHeader>

    <section className="on-ink band" aria-labelledby="hackathon-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="hackathon-title" className="d2">YBA Hackathon Series</h2>
          <Soon />
          <p className="lede">Build a prototype or pursue a blockchain research project with a team, then share your work with industry judges for feedback.</p>
        </div>
        <ol className={styles.steps}>
          {steps.map(([title, text], i) => <li key={title}>
            <span className={styles.stepNumber} aria-hidden="true">{i + 1}</span>
            <h3 className="d3">{title}</h3>
            <p>{text}</p>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="band" aria-labelledby="speakers-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="speakers-title" className="d2">Guest Speaker Series</h2>
          <Soon />
          <p className="lede">Ask developers and founders about their projects, the problems they face, and careers in blockchain.</p>
        </div>
        <ul className={styles.speakers}>
          {speakers.map(([title, text, Art]) => <li key={title}>
            <StoryPanel><Art /></StoryPanel>
            <h3 className="d4">{title}</h3>
            <p className="quiet">{text}</p>
          </li>)}
        </ul>
      </div>
    </section>

    <section className="band band-grey" aria-labelledby="workshops-title">
      <div className={`wrap ${styles.workshops}`}>
        <div className={styles.workshopsHead}>
          <h2 id="workshops-title" className="d3">YBA Workshops</h2>
          <Soon />
          <p className="lede">Our planned workshops cover blockchain basics and guided exercises, including setting up a wallet and testing a simple smart contract.</p>
          <Button variant="line" href={REGISTRATION_FORM_URL} external aria-label="Sign up for YBA workshops (opens in a new tab)">Sign up for workshops</Button>
        </div>
        <ul className="rows">
          {workshops.map(([title, text]) => <li key={title} className={styles.workshop}><h3 className="d4">{title}</h3><p className="quiet">{text}</p></li>)}
        </ul>
      </div>
    </section>

    <Close title="Not sure where to begin? Start with lesson 1.">
      <Button href="/curriculum/lessons">Start with the lessons</Button>
      <Go href="/institutions">Partners and sponsors</Go>
    </Close>
  </>
}
