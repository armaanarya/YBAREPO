'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import styles from './chrome.module.css'

const focusableSelector = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

export function Sheet({ open, onClose, label, id, children }: { open: boolean; onClose(): void; label: string; id?: string; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { close.current = onClose }, [onClose])

  useEffect(() => {
    if (!open || !mounted || !panel.current) return
    const dialog = panel.current
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    // Inert all background body children, including the navigation and any footer.
    const inertStates = new Map<HTMLElement, boolean>()
    function disableBackground() {
      for (const child of Array.from(document.body.children)) {
        if (!(child instanceof HTMLElement) || child === overlay.current || child.contains(overlay.current)) continue
        if (!inertStates.has(child)) { inertStates.set(child, child.inert); child.inert = true }
      }
    }
    disableBackground()
    const observer = new MutationObserver(disableBackground)
    observer.observe(document.body, { childList: true })
    document.body.style.overflow = 'hidden'
    const focusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector)).filter(element => element.tabIndex >= 0 && !element.closest('[inert]') && element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden')
    const focusFirst = () => (focusable()[0] ?? dialog).focus()
    focusFirst()
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close.current(); return }
      if (event.key !== 'Tab') return
      const elements = focusable()
      if (!elements.length) { event.preventDefault(); dialog.focus(); return }
      const first = elements[0], last = elements[elements.length - 1]
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog || !dialog.contains(document.activeElement))) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) { event.preventDefault(); first.focus() }
    }
    function guardFocus(event: FocusEvent) {
      if (!dialog.contains(event.target as Node)) focusFirst()
    }
    document.addEventListener('keydown', handleKey, true)
    document.addEventListener('focusin', guardFocus)
    return () => {
      observer.disconnect()
      document.removeEventListener('keydown', handleKey, true)
      document.removeEventListener('focusin', guardFocus)
      inertStates.forEach((inert, element) => { element.inert = inert })
      document.body.style.overflow = previousOverflow
      if (previousFocus?.isConnected) previousFocus.focus()
    }
  }, [open, mounted])

  if (!mounted || !open) return null
  return createPortal(<div ref={overlay} className={styles.sheetBackdrop} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div ref={panel} id={id} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} className={`on-ink ${styles.sheetPanel}`}>{children}</div>
  </div>, document.body)
}
