'use client'

import { Compass, Lightbulb, MessageCircle, UserRound } from 'lucide-react'
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'

// Motion pieces for the home concepts. Each one is small and does one thing:
//   Reveal      content rises in when it scrolls into view (optionally one child after another)
//   Scrub       a value tied to the scroll position (parallax, spreading cards)
//   ScrubText   a sentence that fills in word by word as you scroll through it
//   CountUp     a figure that counts up the first time it is seen
//   ScrollRow   a wide row of tiles that slides sideways as the page scrolls
//   StepsShow   a list of steps that advances by itself and swaps the picture beside it
// All of them stand still when the visitor has asked for reduced motion.

// When the browser is busy (videos and photos loading) animations should catch up, not crawl:
// without this a slow frame stretches every entrance and content sits half-faded on screen.
if (typeof window !== 'undefined') gsap.ticker.lagSmoothing(0)

const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Vars = Record<string, string | number>

export function Reveal({ children, className, style, stagger = 0, delay = 0, from, to }: { children: ReactNode; className?: string; style?: CSSProperties; stagger?: number; delay?: number; from?: Vars; to?: Vars }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || still()) return
    const targets = stagger ? Array.from(el.children) : el
    const ctx = gsap.context(() => {
      gsap.fromTo(targets, from ?? { y: 40, opacity: 0 }, { ...(to ?? { y: 0, opacity: 1 }), duration: 0.9, ease: 'power3.out', stagger, delay, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
    })
    return () => ctx.revert()
  }, [stagger, delay, from, to])
  return <div ref={ref} className={className} style={style}>{children}</div>
}

export function Scrub({ children, className, from, to, root, start = 'top bottom', end = 'bottom top' }: { children: ReactNode; className?: string; from: Vars; to: Vars; /** CSS selector of an ancestor to measure against instead of this element. */ root?: string; start?: string; end?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || still()) return
    const trigger = (root && el.closest(root)) || el
    const ctx = gsap.context(() => {
      gsap.fromTo(el, from, { ...to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: 0.6 } })
    })
    return () => ctx.revert()
  }, [from, to, root, start, end])
  return <div ref={ref} className={className}>{children}</div>
}

export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || still()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el.children, { opacity: 0.22 }, { opacity: 1, ease: 'none', stagger: 0.06, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: 0.4 } })
    })
    return () => ctx.revert()
  }, [])
  return (
    <span ref={ref} className={className}>
      {text.split(' ').map((w, i) => (<span key={`${w}-${i}`}>{w} </span>))}
    </span>
  )
}

export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/)
    if (!el || !m || still()) return
    const [, pre = '', num = '0', post = ''] = m
    const target = Number.parseFloat(num.replace(/,/g, ''))
    const decimals = num.includes('.') ? (num.split('.')[1] ?? '').length : 0
    const fmt = (v: number) => `${pre}${v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${post}`
    const state = { v: 0 }
    const ctx = gsap.context(() => {
      gsap.to(state, { v: target, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(state.v) }, scrollTrigger: { trigger: el, start: 'top 92%', once: true } })
    })
    return () => { ctx.revert(); el.textContent = value }
  }, [value])
  return <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>{value}</span>
}

export function ScrollRow({ children, className, reverse = false, travel = 22 }: { children: ReactNode; className?: string; reverse?: boolean; /** How far the row slides, as a percent of its own width. */ travel?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || still()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { xPercent: reverse ? -travel : 0 }, { xPercent: reverse ? 0 : -travel, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
    })
    return () => ctx.revert()
  }, [reverse, travel])
  return <div ref={ref} className={`flex w-max will-change-transform ${className ?? ''}`}>{children}</div>
}

const STEP_ICONS = { idea: Lightbulb, person: UserRound, chat: MessageCircle, compass: Compass }

export type Step = { day: string; title: string; body: string; img: string; alt: string; icon: keyof typeof STEP_ICONS }

export function StepsShow({ steps, children }: { steps: Step[]; children?: ReactNode }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || still()) return
    const id = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), 3200)
    return () => window.clearTimeout(id)
  }, [active, paused, steps.length])

  return (
    <div className="grid gap-4 lg:grid-cols-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <style>{'@keyframes steps-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }'}</style>
      <ol className="m-0 flex list-none flex-col gap-2 p-0">
        {steps.map((s, i) => {
          const on = i === active
          const StepIcon = STEP_ICONS[s.icon]
          return (
            <li key={s.title} className="flex flex-1">
              <button type="button" onClick={() => setActive(i)} aria-pressed={on} className={`relative flex w-full cursor-pointer items-center gap-4 overflow-hidden rounded-[0.75rem] border-0 p-4 text-left transition-colors duration-500 ${on ? 'bg-[#042f34] text-white' : 'bg-white text-[#042f34]'}`}>
                <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center rounded-[0.75rem] transition-colors duration-500 ${on ? 'bg-lime text-[#042f34]' : 'bg-[#f3f4f1] text-[#042f34]'}`}><StepIcon className="h-[1.1rem] w-[1.1rem]" /></span>
                <span className="flex-1">
                  <b className="block text-[1.05rem] font-medium tracking-[-0.02em]">{s.title}</b>
                  <span className={`text-[0.8rem] leading-snug ${on ? 'text-white/65' : 'text-[#042f34]/60'}`}>{s.body}</span>
                </span>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] max-sm:hidden font-medium tracking-[0.04em] transition-colors duration-500 ${on ? 'bg-white/10 text-white' : 'bg-[#f3f4f1]'}`}>{s.day}</span>
                {on && <span key={active} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-lime" style={{ animation: paused ? 'none' : 'steps-fill 3.2s linear forwards' }} />}
              </button>
            </li>
          )
        })}
      </ol>
      <div className="relative min-h-[22rem] overflow-hidden rounded-[0.75rem]">
        {steps.map((s, i) => (
          <img key={s.img} src={s.img} alt={i === active ? s.alt : ''} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-out ${i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`} />
        ))}
        {children}
      </div>
    </div>
  )
}
