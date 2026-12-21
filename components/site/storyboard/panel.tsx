'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './storyboard.module.css'

/** Storyboard art that loops only while on screen, the tab is visible, and motion is allowed. */
export function StoryPanel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const panel = ref.current
    if (!panel) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const update = () => { panel.dataset.active = String(visible && !document.hidden && !motion.matches) }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() }, { threshold: 0.25 })
    observer.observe(panel)
    document.addEventListener('visibilitychange', update)
    motion.addEventListener('change', update)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); motion.removeEventListener('change', update) }
  }, [])
  return <div ref={ref} data-active="false" className={styles.panel} aria-hidden="true">{children}</div>
}
