'use client'

import Image from 'next/image'
import { Bars } from '@/components/yba/Bars'
import { Button, Go } from '@/components/yba/Button'
import { Close, PageHeader, SectionHead } from '@/components/yba/PageHeader'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import { track } from '@/lib/track'
import styles from './page.module.css'

const officers = [
  { name: 'Sumedh Seetharaman', role: 'Finance Lead', team: 'Curriculum', photo: '/officers/sumedh-portrait.webp' },
  { name: 'Arnav Mani', role: 'Engineering Lead', team: 'Curriculum', photo: '/officers/arnav-portrait.webp' },
  { name: 'Riday Appanagari', role: 'Head of Mentorship', team: 'Curriculum', photo: '/officers/riday-portrait.webp' },
  { name: 'Manas Patel', role: 'Marketing', team: 'Marketing', photo: '/officers/manas-portrait.webp' },
  { name: 'Megan Hu', role: 'Marketing Associate', team: 'Marketing', photo: '/officers/megan-portrait.webp' },
  { name: 'Anay Kalchuri', role: 'Operations', team: 'Operations', photo: '/officers/anay-portrait.webp' },
]
const goals = ['Launch first YBA Hackathon with 50+ participants', 'Host 10 Guest Speaker sessions in Year 1', 'Establish YBA chapters at 5+ schools', 'Partner with collegiate blockchain associations', 'Create a certified blockchain literacy curriculum for high school students']
const officerUrl = 'https://docs.google.com/forms/u/1/d/e/1FAIpQLSenAFo38AY_SVwQkZxSfRKwD02WtL9WvTbiLDDR6nueIeXeBw/viewform?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleARQvtxleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaeopVqsE6hVUDF8yxmdF6HdYnAx2RW1lP8jIrTMJ-AE2GuKgxuQW-UGaW3K_g_aem_Rl0RZ3E5hOtb2g0W09rogw'

export function AboutView() {
  return <>
    <PageHeader figure="people" title="Blockchain learning, led by students." lede="We want students to start YBA chapters at their schools, share lessons, and work on blockchain projects together.">
      <Button href="#officers">Meet the officers</Button>
      <Button href="#goals" variant="line">See our goals</Button>
    </PageHeader>

    <section className={`wrap ${styles.founder}`} aria-labelledby="founder-name">
      <Image src="/armaan.webp" alt="Armaan Arya, Founder of YBA" width={640} height={800} priority sizes="(max-width: 860px) 100vw, 40vw" className={`grey-photo ${styles.founderPhoto}`} />
      <div className={styles.founderText}>
        <div>
          <h2 id="founder-name" className="d2">Armaan Arya</h2>
          <p className={`d4 ${styles.role}`}>Founder &amp; President</p>
        </div>
        <div className={styles.bio}>
          <p>Armaan founded YBA to help high school students learn about blockchain before college.</p>
          <p>YBA gives students a place to study the technology together and try building with it.</p>
        </div>
        <div className={styles.social}>
          <Go href="https://www.tiktok.com/@yba.official?_r=1&_t=ZT-95eKaLZHeYg" external>TikTok</Go>
          <Go href="https://www.instagram.com/yba.net9?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr" external>Instagram</Go>
        </div>
      </div>
    </section>

    <section className="on-ink band" aria-label="Founder's note">
      <div className={`wrap ${styles.quote}`}>
        <blockquote className="d2">“Traditional education wasn&apos;t preparing my generation for what&apos;s coming. So I built the bridge myself.”</blockquote>
        <p className="lede">At YBA, students learn how blockchains record transactions and manage digital ownership. Projects give members a chance to test those ideas and understand their limits.</p>
      </div>
    </section>

    <section id="officers" className="band">
      <div className="wrap">
        <SectionHead title="Meet the officers"><p className="lede">Meet the students who run our lessons, outreach, and events.</p></SectionHead>
        <ul className={styles.officers} aria-label="YBA officers">
          {officers.map(o => <li key={o.name}>
            <Image src={o.photo} alt="" width={640} height={640} sizes="(max-width: 600px) 50vw, (max-width: 1200px) 33vw, 17vw" />
            <h3 className="d4">{o.name}</h3>
            <p>{o.role}</p>
            {o.team !== o.role && <p className="quiet">{o.team} team</p>}
          </li>)}
        </ul>
        <Go href={officerUrl} external onClick={() => track('officer_click', 'about')}>Apply to be a YBA officer</Go>
      </div>
    </section>

    <section id="goals" className="band band-grey" aria-labelledby="goals-title">
      <div className={`wrap ${styles.goals}`}>
        <div className={styles.goalsHead}>
          <SectionHead id="goals-title" title="What we plan to build"><p className="lede">Our goals include hackathons where members work in teams, test what they have learned, and present their projects.</p></SectionHead>
          <Bars figure="wall" interactive className={styles.goalsBars} />
        </div>
        <div>
          <h3 className={`d4 ${styles.goalsLabel}`}>Year one goals</h3>
          <ul className="rows">{goals.map(goal => <li key={goal} className={styles.goal}>{goal}</li>)}</ul>
        </div>
      </div>
    </section>

    <Close title="Come learn blockchain with students your age.">
      <Button href={REGISTRATION_FORM_URL}>Join YBA</Button>
      <Go href="/curriculum">See the curriculum</Go>
    </Close>
  </>
}
