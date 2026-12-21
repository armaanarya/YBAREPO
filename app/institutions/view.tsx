import Image from 'next/image'
import { Button, Go } from '@/components/yba/Button'
import { Close, PageHeader, SectionHead } from '@/components/yba/PageHeader'
import styles from './page.module.css'

const partners = [
  { name: 'college.xyz', url: 'https://college.xyz', logo: '/partners/collegexyz.webp', kind: 'Collegiate network · Nonprofit', tagline: 'Blockchain opportunities for college students.', body: ['college.xyz is a nonprofit that connects college students with crypto projects. Its programs include company bounties, research opportunities, and conference support, including the student-led University Blockchain Conference.', 'YBA introduces blockchain in high school. Through college.xyz, students can find campus chapters and explore paid projects or internships as they move into college.', 'In our first year together, we plan to introduce members to college.xyz chapters and share its opportunities. We also plan to invite people from its network to speak at YBA and judge hackathon projects.'] },
  { name: 'Compound Foundation', url: 'https://www.compound.xyz/', logo: '/partners/compound-foundation-square.png', kind: 'DeFi · Foundation', tagline: 'Learn about decentralized lending.', body: ['Compound is a decentralized lending protocol. Our partnership with Compound Foundation gives students a chance to learn from people working in decentralized finance.', 'Compound Foundation is also sponsoring YBA HACKS, our hackathon for Bay Area high school students. The event will feature a guest speaker from the Foundation.'] },
]
const COLLEGE_STATS = [['100+', 'Campus clubs'], ['2,500+', 'Student builders'], ['100+', 'Bounties hosted']]

export function InstitutionsView() {
  return <>
    <PageHeader figure="temple" title="Our partners and sponsors" lede="Our partners help us connect students with blockchain projects and people in the field. Our sponsors support YBA events, including YBA HACKS.">
      <Button href="mailto:armaanarya100@gmail.com">Email us</Button>
      <Button href="#partners" variant="line">Meet our partners</Button>
    </PageHeader>

    <section id="partners" className="wrap" aria-label="Partners">
      <SectionHead title="Partners"><p className="lede">Organizations working with us on student programs and events.</p></SectionHead>
      {partners.map(p => <article key={p.name} className={styles.partner}>
        <Image src={p.logo} alt={`${p.name} logo`} width={400} height={400} sizes="(max-width: 860px) 160px, 24vw" className={`grey-photo ${styles.logo}`} />
        <div className={styles.partnerHead}>
          <h3 className="d3">{p.name}</h3>
          <p className="quiet">{p.kind}</p>
          <p className="d4">{p.tagline}</p>
          <Go href={p.url} external>Visit {p.name}</Go>
        </div>
        <div className={styles.partnerBody}>
          {p.body.map(para => <p key={para}>{para}</p>)}
          {p.name === 'college.xyz' && <>
            <dl className={styles.stats}>{COLLEGE_STATS.map(([value, label]) => <div key={label}><dt>{label}</dt><dd className="d4">{value}</dd></div>)}</dl>
            <p className="small quiet">Figures from college.xyz</p>
          </>}
        </div>
      </article>)}
    </section>

    <section className="band" aria-label="Sponsors">
      <div className="wrap">
        <div className={`on-ink ${styles.sponsor}`}>
          <div className={styles.sponsorText}>
            <h2 className="d3">Compound Foundation sponsors YBA HACKS.</h2>
            <p className="lede">YBA HACKS will feature a guest speaker from Compound Foundation. Thank you to Compound Foundation for sponsoring YBA HACKS and supporting our students.</p>
            <Go href="https://www.compound.xyz/" external>Visit Compound</Go>
          </div>
          <Image src="/partners/compound-foundation-sponsor.png" alt="Compound Foundation logo" width={304} height={94} className="grey-photo" />
        </div>
      </div>
    </section>

    <Close title="Schools and sponsors can reach us by email.">
      <Button href="mailto:armaanarya100@gmail.com">Email us</Button>
      <Go href="/newsletters">Read our monthly update</Go>
    </Close>
  </>
}
