import Link from 'next/link'
import type { MouseEventHandler, ReactNode } from 'react'
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react'
import styles from './yba.module.css'

type Click = MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
const isInternal = (href: string) => (href.startsWith('/') && !href.startsWith('//')) || href.startsWith('#')

export function Button({ variant = 'solid', href, external, onClick, children, className = '', type = 'button', 'aria-label': label }: {
  variant?: 'solid' | 'line'
  href?: string
  external?: boolean
  onClick?: Click
  children: ReactNode
  className?: string
  type?: 'button' | 'submit'
  'aria-label'?: string
}) {
  const props = { className: `${styles.button} ${styles[variant]} ${className}`, onClick, 'aria-label': label }
  if (href === undefined) return <button type={type} {...props}>{children}</button>
  if (!external && isInternal(href)) return <Link href={href} {...props}>{children}</Link>
  return <a href={href} {...props} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{children}</a>
}

/** An inline "go there" link with an arrow that leans the way it leads. */
export function Go({ href, external, onClick, children, className = '' }: { href: string; external?: boolean; onClick?: Click; children: ReactNode; className?: string }) {
  const Icon = external ? IconArrowUpRight : IconArrowRight
  const content = <><span>{children}{external && <span className="sr-only"> (opens in a new tab)</span>}</span><Icon size={22} stroke={2.25} aria-hidden="true" /></>
  const props = { className: `${styles.go} ${className}`, onClick }
  if (!external && isInternal(href)) return <Link href={href} {...props}>{content}</Link>
  return <a href={href} {...props} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{content}</a>
}
