import { Button, Go } from '@/components/yba/Button'
import { ReadingLayout } from '@/components/yba/ReadingLayout'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import styles from '@/components/yba/reading.module.css'

export function OctoberUpdateView() {
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
  return <ReadingLayout back={{ href: '/newsletters', label: 'All newsletters' }} title="YBA October Update" byline={<>October 2026<br />Youth Blockchain Association<br />Nov 1, 2026</>} after={<div className={styles.next}><Button href={REGISTRATION_FORM_URL}>Join YBA</Button><Go href="/curriculum/lessons">Watch the lessons</Go></div>}>
        <p>Hi everyone,</p>
        <p>Welcome to the first YBA Monthly Update from the Youth Blockchain Association.</p>
        <p>
          Each month, we&apos;ll share what YBA is building with students, supporters, partners, schools, and the broader blockchain community. Alongside major announcements, we&apos;ll cover the work behind them: our progress, the challenges we&apos;re working through, how we&apos;re using our funding, the programs we&apos;re developing, and where we could use your help.
        </p>
        <p>
          You can expect updates on YBA HACKS, our educational curriculum, partnerships, school outreach, student participation, fundraising, and upcoming opportunities. We want this newsletter to keep YBA transparent, document our growth, and give the people supporting our mission a direct way to follow our work and get involved.
        </p>
        <p>
          This October, we&apos;ve focused on planning YBA HACKS, developing our new blockchain curriculum, and growing our student community.
        </p>

        <h2>YBA HACKS</h2>
        <p>
          We&apos;re targeting <strong>April 2027</strong> for YBA HACKS, our first flagship hackathon for Bay Area high school students. Our goal is to bring together approximately <strong>100 students</strong> for a one-day, nine-hour event. Teams will build projects, work with mentors, and present to industry judges.
        </p>

        <h3>Hackathon Venue and date</h3>
        <p>
          We&apos;re evaluating venues across the Bay Area. The venue will determine the final capacity and date, so securing one is our biggest priority right now.
        </p>
        <p>
          We expect YBA HACKS and our related programming to need approximately <strong>$6,500</strong>. This budget covers the venue, food, prizes, student AI access, workshops, equipment, and the tools YBA uses throughout the year.
        </p>
        <p>
          So far, we&apos;ve raised almost <strong>$3,000</strong>, putting us over 40% of the way toward our goal.
        </p>

        <h2>Our new curriculum series</h2>
        <p>
          We&apos;re preparing to formally announce a new YBA blockchain curriculum series for high school students. It will introduce students to blockchain fundamentals, then move into real applications and industry concepts. No prior technical knowledge is required.
        </p>
        <p>
          The series starts with what blockchain is and how it works. Later topics include smart contracts, DeFi, tokenization, stablecoins, infrastructure, DAOs, and the companies building blockchain technology today.
        </p>
        <p>
          We want students to understand blockchain beyond cryptocurrency, including its technology, infrastructure, and the real-world systems being built around it.
        </p>
        <p>
          The first round of educational content is already live on the Youth Blockchain Association YouTube channel, with more coming soon.
        </p>
        <p>
          <a href="https://www.youtube.com/@YouthBlockchainAssociation" {...ext}>Watch the YBA Curriculum Series</a>
        </p>
        <p>
          The curriculum will also support our school chapters and workshops, and eventually help students prepare for YBA HACKS.
        </p>

        <h2>Partnerships</h2>
        <p>
          Thank you to the organizations already formally supporting YBA, including{' '}
          <a href="https://www.openassets.to/" {...ext}>OpenAssets</a> and{' '}
          <a href="https://www.compound.xyz/" {...ext}>Compound Foundation</a> and the donation from the Co-founder of{' '}
          <a href="https://www.tradegix.com/" {...ext}>GIX</a>. We are delighted to continue to have more conversations with leaders in the fintech and blockchain industry.
        </p>
        <p>
          We&apos;re also formally partnered with the{' '}
          <a href="https://www.universityblockchain.org/" {...ext}>University Blockchain Conference</a> and{' '}
          <a href="http://college.xyz" {...ext}>College.xyz</a>. These partnerships help us connect with schools, university blockchain organizations, and the broader industry.
        </p>
        <p>
          We&apos;re continuing conversations with additional sponsors, mentors, and organizations interested in supporting YBA HACKS and our educational programs.
        </p>

        <h2>Growing the YBA community</h2>
        <p>
          Nearly <strong>100 high school students have already expressed interest</strong>{' '}in YBA and the programs we&apos;re building.
        </p>
        <p>
          We&apos;re continuing outreach to schools across the Bay Area while developing workshops, curriculum, student-written content, and opportunities to learn directly from people working in blockchain, fintech, AI, and related industries.
        </p>
        <p>
          Every introduction helps. If you know an industry professional, company, school, mentor, or high school student who might be interested in YBA, we&apos;d appreciate the connection.
        </p>

        <h2>How you can support YBA</h2>
        <p>
          The best way to help right now is to introduce us to students, mentors, venues, sponsors, or others in the industry who might want to get involved.
        </p>
        <p>
          Financial support also helps us keep YBA HACKS and our educational programs accessible to students.
        </p>
        <p>
          <Button href="https://hcb.hackclub.com/donations/start/youth-blockchain-association" external>Support YBA <span className="sr-only">(opens in a new tab)</span></Button>
        </p>
        <p>
          Thank you to everyone who has supported YBA so far. We&apos;re excited about what&apos;s taking shape and look forward to sharing more soon.
        </p>
        <p>
          <strong>Youth Blockchain Association</strong>
          <br />
          <a href="https://joinyba.org/">joinyba.org</a>
        </p>
        <p className={styles.legal}>
          YBA is fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit. Donations are tax deductible to the extent permitted by law.
        </p>

  </ReadingLayout>
}
