import type { ReactNode } from 'react'
import type { FigureName } from '@/lib/bars'
import { Bars } from './Bars'
import styles from './yba.module.css'

/** Every inner page opens the same way: the twelve bars leave the mark and become the page's subject. */
export function PageHeader({ title, lede, figure, children }: { title: ReactNode; lede?: ReactNode; figure: FigureName; children?: ReactNode }) {
  return <header className={`wrap ${styles.pageHeader}`}>
    <div className={styles.pageHeaderText}>
      <h1 className="d2">{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children && <div className={styles.actions}>{children}</div>}
    </div>
    <Bars figure={figure} interactive className={styles.pageFigure} />
  </header>
}

export function SectionHead({ title, id, children }: { title: ReactNode; id?: string; children?: ReactNode }) {
  return <header className={styles.sectionHead}>
    <h2 id={id} className="d3">{title}</h2>
    {children}
  </header>
}

/** The black band that ends a page and runs straight into the footer. */
export function Close({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <section className={`on-ink ${styles.close}`} aria-label="Next step">
    <div className={`wrap ${styles.closeInner}`}>
      <h2 className="d2">{title}</h2>
      <div className={styles.actions}>{children}</div>
      <Bars figure="mark" from="loose" interactive className={styles.closeFigure} />
    </div>
  </section>
}
