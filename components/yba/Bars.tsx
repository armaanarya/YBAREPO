'use client'

import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react'
import { barPath, barTransform, FIGURES, STAGE, type Bar, type FigureName } from '@/lib/bars'

export type BarsHandle = { burst(): void }

const DURATION = 950
const STAGGER = 26
const REACH = 330 // stage units the pointer pushes from
const ease = (p: number) => (p >= 1 ? 1 : p <= 0 ? 0 : 1 - Math.pow(2, -10 * p) * (1 - p))
/** Bars look the same after half a turn, so always take the shorter way round. */
const nearestTurn = (from: number, to: number) => to + 180 * Math.round((from - to) / 180)

type Motion = { ox: number; oy: number; or: number; vx: number; vy: number; vr: number }

/**
 * The twelve bars. Renders `from` on the server (a complete drawing, so the page
 * never depends on scripts), then re-arranges into `figure` once it is on screen.
 * Only runs a frame loop while something is actually moving.
 */
export const Bars = forwardRef<BarsHandle, { figure: FigureName; from?: FigureName; interactive?: boolean; className?: string; label?: string }>(
function Bars({ figure, from = 'mark', interactive = false, className, label }, handle) {
  const svg = useRef<SVGSVGElement>(null)
  const paths = useRef<(SVGPathElement | null)[]>([])
  const now = useRef<Bar[]>(FIGURES[from])
  const start = useRef<Bar[]>(FIGURES[from])
  const target = useRef<Bar[]>(FIGURES[from])
  const startedAt = useRef(-Infinity)
  const motion = useRef<Motion[]>(FIGURES.mark.map(() => ({ ox: 0, oy: 0, or: 0, vx: 0, vy: 0, vr: 0 })))
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const frame = useRef(0)
  const last = useRef(0)
  const run = useRef(() => {})

  useEffect(() => {
    const draw = (time: number) => {
      const dt = Math.min(0.032, (time - last.current) / 1000 || 0.016)
      last.current = time
      let moving = false
      target.current.forEach((to, i) => {
        const p = (time - startedAt.current - i * STAGGER) / DURATION
        const e = ease(p)
        if (p < 1) moving = true
        const a = start.current[i]
        const bar: Bar = { x: a.x + (to.x - a.x) * e, y: a.y + (to.y - a.y) * e, len: a.len + (to.len - a.len) * e, th: a.th + (to.th - a.th) * e, rot: a.rot + (to.rot - a.rot) * e }
        now.current[i] = bar

        // Every bar sits on a spring: the pointer leans on it, a burst kicks it.
        const m = motion.current[i]
        let tx = 0, ty = 0, tr = 0
        if (pointer.current) {
          const dx = bar.x - pointer.current.x, dy = bar.y - pointer.current.y
          const d = Math.hypot(dx, dy) || 1
          if (d < REACH) { const f = (1 - d / REACH) ** 2; tx = (dx / d) * f * 150; ty = (dy / d) * f * 150; tr = (dx > 0 ? 1 : -1) * f * 16 }
        }
        m.vx += ((tx - m.ox) * 120 - m.vx * 15) * dt; m.vy += ((ty - m.oy) * 120 - m.vy * 15) * dt; m.vr += ((tr - m.or) * 120 - m.vr * 15) * dt
        m.ox += m.vx * dt; m.oy += m.vy * dt; m.or += m.vr * dt
        if (Math.abs(m.vx) + Math.abs(m.vy) + Math.abs(m.vr) > 0.5 || Math.abs(tx - m.ox) + Math.abs(ty - m.oy) > 0.5) moving = true

        const el = paths.current[i]
        if (el) { el.setAttribute('d', barPath(bar.len, bar.th)); el.setAttribute('transform', barTransform(bar.x + m.ox, bar.y + m.oy, bar.rot + m.or)) }
      })
      frame.current = moving ? requestAnimationFrame(draw) : 0
    }
    now.current = now.current.map(bar => ({ ...bar }))
    run.current = () => { if (!frame.current) { last.current = performance.now(); frame.current = requestAnimationFrame(draw) } }
    return () => { cancelAnimationFrame(frame.current); frame.current = 0 }
  }, [])

  // Re-arrange when the figure changes and the drawing is on screen.
  useEffect(() => {
    const el = svg.current
    if (!el || target.current === FIGURES[figure]) return
    const go = () => {
      start.current = now.current.map(bar => ({ ...bar }))
      target.current = FIGURES[figure].map((bar, i) => ({ ...bar, rot: nearestTurn(start.current[i].rot, bar.rot) }))
      startedAt.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? -Infinity : performance.now()
      run.current()
    }
    if (!('IntersectionObserver' in window)) { go(); return }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { observer.disconnect(); go() } }, { threshold: 0.2 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [figure])

  useEffect(() => {
    if (!interactive || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const move = (event: PointerEvent) => {
      const box = svg.current?.getBoundingClientRect()
      if (!box || event.pointerType === 'touch') return
      const margin = box.width * 0.25
      const near = event.clientX > box.left - margin && event.clientX < box.right + margin && event.clientY > box.top - margin && event.clientY < box.bottom + margin
      if (!near && !pointer.current) return
      pointer.current = near ? { x: ((event.clientX - box.left) / box.width) * STAGE, y: ((event.clientY - box.top) / box.height) * STAGE } : null
      run.current()
    }
    const leave = () => { pointer.current = null; run.current() }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave) }
  }, [interactive])

  useImperativeHandle(handle, () => ({
    burst() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      motion.current.forEach((m, i) => {
        const bar = now.current[i]
        const a = Math.atan2(bar.y - STAGE / 2, bar.x - STAGE / 2)
        const power = 3600 + (i % 3) * 900
        m.vx += Math.cos(a) * power; m.vy += Math.sin(a) * power; m.vr += (i % 2 ? 1 : -1) * (500 + i * 40)
      })
      run.current()
    },
  }), [])

  return <svg ref={svg} viewBox={`0 0 ${STAGE} ${STAGE}`} className={className} fill="currentColor" overflow="visible" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
    {FIGURES[from].map((bar, i) => <path key={i} ref={el => { paths.current[i] = el }} d={barPath(bar.len, bar.th)} transform={barTransform(bar.x, bar.y, bar.rot)} />)}
  </svg>
})
