'use client'

import { useEffect, useRef, useState } from 'react'

/** True when the reader has asked the system for reduced motion. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(m.matches)
    const on = () => setReduced(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return reduced
}

/**
 * Reveal-on-scroll state for a figure. It starts in its final state, which is what readers without JavaScript, printers
 * and anyone who prefers reduced motion get. Only when the figure starts out of view does it reset, so it can animate in
 * the first time it is at least `threshold` visible.
 */
export function useReveal<T extends Element>(threshold = 0.5) {
  const ref = useRef<T | null>(null)
  const [on, setOn] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight && r.bottom > 0) return
    setOn(false)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, on] as const
}

/**
 * Index that steps through 0..n-1 every `ms` while `run` is true and the element is on screen. Returns -1 when the
 * reader prefers reduced motion, meaning "show every step as active".
 */
export function useCycle<T extends Element>(n: number, ms = 2400) {
  const ref = useRef<T | null>(null)
  const [i, setI] = useState(-1)
  const [visible, setVisible] = useState(false)
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (reduced || !visible) return
    setI((v) => (v < 0 ? 0 : v))
    const id = window.setInterval(() => setI((v) => (v + 1) % n), ms)
    return () => window.clearInterval(id)
  }, [reduced, visible, n, ms])
  return [ref, reduced ? -1 : i, setI] as const
}
