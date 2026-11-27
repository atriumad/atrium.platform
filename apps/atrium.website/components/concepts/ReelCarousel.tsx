'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'

// Hero gallery for the sober home concept: a belt of client reels that turns past a phone.
// The phone stays still in the middle; every couple of seconds the belt moves one place, so each
// reel in turn lands inside the phone and plays there. Reels on either side sit smaller, turned
// and dimmed, like a carousel seen from the front.
//
// Sizing hangs off one CSS variable, --w (the width of the reel inside the phone), so the whole
// thing scales with the screen. Positions are written straight to the elements on each frame;
// React only re-renders when a new reel reaches the phone (to start its video).

export type ReelItem = { src: string; poster?: string | undefined }

const HOLD = 1.9 // seconds a reel stays in the phone
const MOVE = 1.0 // seconds the belt takes to move one place

export default function ReelCarousel({ reels, children }: { reels: ReelItem[]; children?: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reel]'))
    const n = items.length
    if (!n) return
    const state = { p: 0 }

    const place = () => {
      items.forEach((it, i) => {
        // Signed distance from the phone, wrapped so the belt is endless.
        let d = i - state.p
        d = ((((d + n / 2) % n) + n) % n) - n / 2
        const a = Math.abs(d)
        const x = -50 + d * (98 - Math.min(a, 3) * 10)
        const scale = Math.max(0.46, 1 - a * 0.17)
        const turn = Math.max(-42, Math.min(42, -d * 17))
        it.style.transform = `translateX(${x}%) scale(${scale}) rotateY(${turn}deg)`
        it.style.opacity = String(a > 3.1 ? Math.max(0, 1 - (a - 3.1) * 3) : 1)
        it.style.filter = `brightness(${Math.max(0.5, 1 - a * 0.14)})`
        it.style.zIndex = String(100 - Math.round(a * 10))
      })
    }
    place()

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let alive = true
    let tween: gsap.core.Tween | undefined
    const step = () => {
      if (!alive) return
      tween = gsap.to(state, {
        p: state.p + 1,
        duration: MOVE,
        delay: HOLD,
        ease: 'power3.inOut',
        onUpdate: place,
        onComplete: () => {
          setActive(((Math.round(state.p) % n) + n) % n)
          step()
        },
      })
    }
    step()
    return () => {
      alive = false
      tween?.kill()
    }
  }, [])

  return (
    <div ref={wrap} className="relative mx-auto w-full [--w:clamp(9.5rem,19vw,15.5rem)]" style={{ height: 'calc(var(--w) * 1.52)', perspective: '1300px' }}>
      {reels.map((r, i) => (
        <div key={r.src} data-reel className="absolute top-[7px] left-1/2 aspect-[9/16] w-[var(--w)] overflow-hidden rounded-[1.5rem] bg-black will-change-transform">
          {r.poster && <img src={r.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          {i === active && (
            <video key={r.src} src={r.src} poster={r.poster} autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
          )}
        </div>
      ))}
      {/* The phone: a frame over the middle of the belt. It never moves. */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 z-[200] box-content w-[var(--w)] -translate-x-1/2 rounded-t-[2rem] border-[7px] border-b-0 border-[#0b1f22] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_30px_80px_rgba(0,0,0,0.45)]">
        <span className="absolute top-2 left-1/2 h-[1.1rem] w-[34%] -translate-x-1/2 rounded-full bg-[#0b1f22]" />
        {children}
      </div>
    </div>
  )
}
