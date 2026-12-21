import Link from 'next/link'
import { IconArrowRight } from '@tabler/icons-react'
import { Button, Go } from '@/components/yba/Button'
import { Close, PageHeader } from '@/components/yba/PageHeader'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'
import styles from '../articles/articles.module.css'

export function NewslettersView() {
  return <>
    <PageHeader figure="paper" title="The YBA Monthly Update" lede="Each month we share what YBA is building, how the money is being used, and where we could use your help." />
    <section className={`wrap ${styles.index}`} aria-label="Issues">
      <ul className="rows">
        <li>
          <Link href="/newsletters/october-2026" className={styles.issue}>
            <span className="quiet">October 2026<br />Issue 1</span>
            <div className={styles.rowText}><h2 className="d3">YBA October Update</h2><span className="lede">Planning YBA HACKS, our new blockchain curriculum series, partnerships, and a growing student community.</span></div>
            <IconArrowRight size={36} stroke={2.25} aria-hidden="true" />
          </Link>
        </li>
      </ul>
    </section>
    <Close title="Come build it with us."><Button href={REGISTRATION_FORM_URL}>Join YBA</Button><Go href="https://hcb.hackclub.com/donations/start/youth-blockchain-association" external>Support YBA</Go></Close>
  </>
}
