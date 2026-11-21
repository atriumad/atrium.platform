import { Eyebrow } from '@atrium/ui'
import {
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  Camera,
  Check,
  Clapperboard,
  Heart,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Play,
  Rocket,
  Send,
  Users,
} from 'lucide-react'
import type { Metadata } from 'next'
import E from '@/components/cms/Editable'
import LazyVideo from '@/components/media/LazyVideo'
import CTABanner from '@/components/sections/CTABanner'
import PurchaseFAQ, { type FAQItem } from '@/components/sections/PurchaseFAQ'
import LogoTicker from '@/components/ui/LogoTicker'
import { OutlineCTA, PillCTA } from '@/components/ui/PillCTA'
import TransitionLink from '@/components/ui/TransitionLink'
import { CAL_LINKS } from '@/lib/cal'
import { clients } from '@/lib/clients'
import { CTA } from '@/lib/cta'
import { findReel, reelDelivery } from '@/lib/reels'
import { caseStudies } from '@/lib/work'

// Social Media and Content (Attention engine). Built like a product page: a moving wall of real
// client work in the hero, then composed "screens" (an Instagram profile, a content calendar,
// a comment thread, a boosted post) instead of plain text cards. Every image and reel is
// Atrium's own client work: reels from cdn.atriumad.com, designed posts in /images/social.

export const metadata: Metadata = {
  title: 'Restaurant Social Media and Content — Atrium',
  description:
    'Reels, photos and daily social media management for restaurants, planned around what you need to sell: weeknights, brunch, catering and events. Shot in your kitchen, posted on time, every comment answered.',
  alternates: { canonical: '/services/social-media' },
}

const IMG = (name: string) => `/images/social/${name}.jpg`

function reel(match: string) {
  const src = findReel(match)
  return src ? { src, poster: reelDelivery(src).poster } : null
}

// Hero wall: three columns that drift up and down, mixing reels (posters) and designed posts.
const WALL: string[][] = [
  ['catering', 'r:chicken tikka', 'happy-hour', 'r:brunch coffee', 'pizza-deal'],
  ['r:compilation ambience 2', 'taco-naco', 'r:rush order skit', 'date-night', 'r:build a bowl'],
  ['late-night', 'r:oysters day', 'valentines', 'r:pov asmr 1', 'now-open'],
  ['r:exotic drinks', 'wing-day', 'r:dinner on the patio', 'save-the-date', 'r:house or ranch'],
]

const FORMATS = [
  { label: 'Reels', match: 'chicken tikka' },
  { label: 'Promos', img: 'tuesday-promo' },
  { label: 'Chef POV', match: 'chwf_ jul12 pov preparation - 01' },
  { label: 'Events', img: 'save-the-date' },
  { label: 'Skits', match: 'rush order skit' },
  { label: 'Catering', img: 'catering-promo' },
  { label: 'Stories', match: 'happy hour is waiting' },
]

const PROFILE_GRID = ['taco-naco', 'r:compilation single item', 'taco-naco-2', 'taco-tuesday', 'happy-hour', 'r:camera photos trend', 'late-night', 'catering', 'pizza-deal']

const FAQ: FAQItem[] = [
  { signal: 'Rhythm', question: 'How often do you shoot?', answer: 'Every month, on location. The shot list comes from that month’s calendar, so the content always matches what you need to sell.' },
  { signal: 'Approval', question: 'Do I approve posts before they go live?', answer: 'Yes. You see the month’s calendar and the finished posts first. Nothing publishes without your OK.' },
  { signal: 'Community', question: 'Who answers comments and messages?', answer: 'We do, every day, in your brand’s voice. Questions we can’t answer, and anything sensitive, come straight to you.' },
  { signal: 'Creators', question: 'Do you work with influencers?', answer: 'Yes, through Fork & Film: local food creators book a visit, film their meal and post it. It’s an add-on you can turn on any month.' },
  { signal: 'Results', question: 'How do I know it’s working?', answer: 'Your Atrium dashboard shows reach, saves, profile visits and clicks to reserve or order, and each month’s report explains what changed and why.' },
]

const MONTH = [
  { day: 'Day 1', title: 'Strategy call', body: 'What to sell this month, what worked last month.' },
  { day: 'Day 3', title: 'Shot list', body: 'Dishes, moments and formats, planned first.' },
  { day: 'Day 7', title: 'Shoot day', body: 'On location, around your service.' },
  { day: 'Day 12', title: 'You approve', body: 'The calendar and every post, before it goes live.' },
  { day: 'Daily', title: 'Post and reply', body: 'On schedule. Comments and DMs answered.' },
  { day: 'Day 28', title: 'Report', body: 'Reach, saves and booking clicks in your dashboard.' },
]

/** A tile that is either a reel poster (prefixed "r:") or a designed post. */
function Tile({ id, className = '', video = false }: { id: string; className?: string; video?: boolean }) {
  if (id.startsWith('r:')) {
    const r = reel(id.slice(2))
    if (!r) return <div className={`bg-cream/10 ${className}`} />
    return video ? (
      <LazyVideo src={r.src} poster={r.poster} className={`object-cover ${className}`} decorative />
    ) : (
      <span className={`relative block overflow-hidden ${className}`}>
        {r.poster && <img src={r.poster} alt="" loading="lazy" className="h-full w-full object-cover" />}
        <Play aria-hidden="true" className="absolute top-2 right-2 h-3.5 w-3.5 fill-white text-white drop-shadow" />
      </span>
    )
  }
  return <img src={IMG(id)} alt="" loading="lazy" className={`object-cover ${className}`} />
}

const H2 = 'm-0 text-[clamp(2.3rem,4.4vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.025em]'

export default function SocialMediaPage() {
  const tacoNaco = caseStudies.find((c) => c.slug === 'taco-naco')
  const shootReel = reel('chwf_ jul12 pov preparation - 01')
  const editReel = reel('pov asmr 1')
  const creatorReel = reel('camera photos trend')

  return (
    <>
      <style>{`
        @keyframes sm-up { from { transform: translateY(0) } to { transform: translateY(-50%) } }
        .sm-col { animation: sm-up var(--d, 60s) linear infinite; }
        .sm-col.rev { animation-direction: reverse; }
        @media (prefers-reduced-motion: reduce) { .sm-col { animation: none } }
      `}</style>

      {/* ── Hero: moving wall of real work ─────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-dark">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-full md:w-[62%]">
          <div className="grid h-full rotate-[-6deg] scale-[1.25] grid-cols-3 gap-3 md:grid-cols-4">
            {WALL.map((col, c) => (
              <div key={c} className={`overflow-hidden ${c === 3 ? 'max-md:hidden' : ''}`}>
                <div className={`sm-col flex flex-col gap-3 ${c % 2 ? 'rev' : ''}`} style={{ ['--d' as string]: `${55 + c * 8}s` }}>
                  {[...col, ...col].map((id, i) => (
                    <Tile key={`${id}-${i}`} id={id} className={`block w-full rounded-xl ${id.startsWith('r:') ? 'aspect-[9/16]' : 'aspect-[4/5]'}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#042f34_0%,#042f34_38%,rgba(4,47,52,0.82)_55%,rgba(4,47,52,0.25)_100%)] max-md:bg-[linear-gradient(180deg,rgba(4,47,52,0.55)_0%,#042f34_62%)]" />

        <div className="mx-auto flex min-h-[min(92svh,860px)] max-w-[var(--container-max)] flex-col justify-end px-[var(--gutter)] pt-[8rem] pb-8 max-md:pt-[16rem]">
          <Eyebrow className="mb-6" tone="on-dark">
            <E>Social media and content · Attention</E>
          </Eyebrow>
          <h1 className="m-0 max-w-[13ch] text-[clamp(3rem,7vw,6.2rem)] font-normal leading-[0.95] tracking-[-0.03em] text-cream">
            <E>
              Posts that make people <em className="font-serif text-lime italic">hungry.</em>
            </E>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-cream/[0.78]">
            <E>Reels, photos and daily posting, planned around what you need to sell. Shot in your kitchen, posted on time, every comment answered.</E>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PillCTA external href={CTA.primary.href} tone="on-dark">
              {CTA.primary.label}
            </PillCTA>
            <OutlineCTA href="/work" tone="on-dark">
              See the work
            </OutlineCTA>
          </div>

          {/* Format chip bar, pinned to the bottom of the hero */}
          <div className="mt-12 rounded-2xl bg-cream p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <ul className="m-0 flex list-none gap-1 overflow-x-auto p-0 [scrollbar-width:none]">
              <li className="flex shrink-0 items-center px-4 text-xs font-semibold tracking-[0.12em] text-charcoal/60 uppercase">
                <E>We make</E>
              </li>
              {FORMATS.map((f) => (
                <li key={f.label} className="flex shrink-0 items-center gap-3 rounded-xl py-1.5 pr-5 pl-1.5 transition hover:bg-charcoal/[0.06]">
                  <Tile id={f.img ?? `r:${f.match}`} className="block h-11 w-9 rounded-lg" />
                  <span className="whitespace-nowrap text-[0.95rem] text-charcoal">{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <LogoTicker clients={clients} label="Content for hospitality brands across Houston and Kansas City" size="compact" />

      {/* ── Why: the profile guests check before booking ───────────────── */}
      <section className="overflow-hidden px-[var(--gutter)] py-16 md:py-24" style={{ background: 'var(--surface-page)' }}>
        <div className="mx-auto grid max-w-[var(--container-max)] items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <Eyebrow className="mb-6">
              <E>Why it matters</E>
            </Eyebrow>
            <h2 className={H2} style={{ color: 'var(--teal-800)' }}>
              <E>
                Your feed is the new <em className="font-serif italic">front window.</em>
              </E>
            </h2>
            <p className="type-lead mt-6" style={{ color: 'var(--text-body)' }}>
              <E>Guests check your Instagram before they book. A feed that went quiet in March, or a reel that doesn’t look like your food, quietly costs you the table.</E>
            </p>
            <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2">
              {[
                ['Planned', 'Every post has a job: a night, a dish, an event.'],
                ['Shot on location', 'Your food, your room, your people.'],
                ['Posted on time', 'A steady rhythm, never a quiet month.'],
                ['Answered daily', 'Comments and DMs, in your voice.'],
              ].map(([t, b]) => (
                <li key={t} className="flex gap-3 rounded-xl border border-[rgba(4,47,52,0.1)] bg-white/60 p-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime">
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-charcoal" strokeWidth={2.5} />
                  </span>
                  <span>
                    <b className="block text-[0.95rem] font-semibold text-charcoal">
                      <E>{t}</E>
                    </b>
                    <span className="text-sm text-muted">
                      <E>{b}</E>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Composition: profile phone + floating proof */}
          <div className="relative mx-auto w-full max-w-[34rem] py-6">
            <div aria-hidden="true" className="absolute inset-x-6 inset-y-0 rounded-[2.5rem] bg-lime" />
            <div className="relative mx-auto w-[min(19rem,74%)] rounded-[2.4rem] border-[7px] border-charcoal bg-white shadow-[0_30px_80px_rgba(4,47,52,0.3)]">
              <div className="overflow-hidden rounded-[1.9rem]">
                <div className="flex items-center gap-3 px-4 pt-5 pb-3">
                  <img src={IMG('taco-naco')} alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-[#e1306c] ring-offset-2" />
                  <div className="grid flex-1 grid-cols-3 text-center text-charcoal">
                    {[
                      ['1,000+', 'posts'],
                      [tacoNaco?.metrics[1]?.number ?? '23.58K', 'followers'],
                      ['412', 'following'],
                    ].map(([n, l]) => (
                      <span key={l} className="leading-tight">
                        <b className="block text-[0.85rem]">{n}</b>
                        <span className="text-[0.65rem] text-muted">{l}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <p className="m-0 px-4 text-[0.75rem] leading-snug text-charcoal">
                  <b>Taco Naco KC</b>
                  <br />
                  <span className="text-muted">Street tacos · Kansas City · Order online ↓</span>
                </p>
                <div className="mt-3 grid grid-cols-3 gap-0.5">
                  {PROFILE_GRID.map((id) => (
                    <Tile key={id} id={id} className="block aspect-[4/5] w-full" />
                  ))}
                </div>
              </div>
            </div>

            {/* floating DM */}
            <div className="absolute top-10 left-0 max-w-[13rem] rounded-2xl rounded-bl-sm bg-white p-3 text-[0.8rem] leading-snug text-charcoal shadow-[0_14px_40px_rgba(4,47,52,0.2)] max-sm:-top-6">
              <span className="mb-1 flex items-center gap-1.5 text-[0.65rem] font-semibold tracking-wide text-muted uppercase">
                <Send aria-hidden="true" className="h-3 w-3" /> New message
              </span>
              <E>Do you cater for 40 people this Saturday?</E>
            </div>
            {/* saved chip */}
            <div className="absolute top-[44%] right-0 flex items-center gap-2 rounded-full bg-charcoal py-2 pr-4 pl-2 text-[0.8rem] text-cream shadow-lg">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-amber">
                <Bookmark aria-hidden="true" className="h-3.5 w-3.5 fill-charcoal text-charcoal" />
              </span>
              <span>
                <b>1.2K</b> saves this week
              </span>
            </div>
            {/* stat card */}
            <div className="absolute bottom-2 left-2 w-[12.5rem] rounded-2xl bg-dark p-4 text-cream shadow-[0_20px_50px_rgba(4,47,52,0.35)] max-sm:left-0">
              <p className="m-0 text-[0.65rem] tracking-[0.14em] text-cream/60 uppercase">Impressions</p>
              <p className="m-0 mt-1 font-serif text-[2.2rem] italic leading-none text-lime">{tacoNaco?.metrics[0]?.number ?? '2.47M'}</p>
              <svg viewBox="0 0 120 32" className="mt-2 h-8 w-full" aria-hidden="true">
                <path d="M0 28 L15 25 L30 26 L45 20 L60 21 L75 14 L90 12 L105 6 L120 3" fill="none" stroke="#b8e89a" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── The work: dark bento ───────────────────────────────────────── */}
      <section className="bg-dark px-[var(--gutter)] py-16 md:py-24">
        <div className="mx-auto max-w-[var(--container-max)]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${H2} max-w-[16ch]`} style={{ color: 'var(--cloud-300)' }}>
              <E>
                Made in real kitchens, <em className="font-serif text-lime italic">for real menus.</em>
              </E>
            </h2>
            <OutlineCTA href="/work" tone="on-dark">
              All case studies
            </OutlineCTA>
          </div>

          <div className="grid auto-rows-[9.5rem] grid-cols-2 gap-3 md:auto-rows-[11rem] md:grid-cols-6 md:gap-4">
            <figure className="relative col-span-1 row-span-3 m-0 overflow-hidden rounded-2xl md:col-span-2 md:row-span-4">
              <Tile id="r:build a bowl" video className="h-full w-full" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-4 text-sm text-cream">Jerusalem Cafe · Build a bowl</figcaption>
            </figure>
            <img src={IMG('catering')} alt="Catering special post for Aahaa" loading="lazy" className="col-span-1 row-span-2 h-full w-full rounded-2xl object-cover md:col-span-1" />
            <figure className="relative col-span-1 row-span-2 m-0 overflow-hidden rounded-2xl md:col-span-1 md:row-span-3">
              <Tile id="r:happy hour is waiting" video className="h-full w-full" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-3 text-xs text-cream">Don Chuy’s · Happy hour</figcaption>
            </figure>
            <div className="col-span-1 row-span-2 flex flex-col justify-between rounded-2xl bg-lime p-5 text-charcoal md:col-span-2">
              <p className="m-0 text-xs tracking-[0.14em] uppercase opacity-70">
                <E>Every month, per restaurant</E>
              </p>
              <p className="m-0">
                <span className="block font-serif text-[clamp(2.6rem,4.5vw,4rem)] italic leading-none">20–40</span>
                <span className="mt-2 block text-sm">
                  <E>posts, reels and stories, from one shoot day.</E>
                </span>
              </p>
            </div>
            <img src={IMG('taco-tuesday')} alt="Taco Tuesday post for Don Chuy’s" loading="lazy" className="col-span-1 row-span-2 h-full w-full rounded-2xl object-cover" />
            <img src={IMG('date-night')} alt="Date night post for T’ÄHÄ" loading="lazy" className="col-span-1 row-span-2 h-full w-full rounded-2xl object-cover max-md:hidden" />
            <figure className="relative col-span-1 row-span-2 m-0 overflow-hidden rounded-2xl">
              <Tile id="r:house or ranch" video className="h-full w-full" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-3 text-xs text-cream">Old Shawnee Pizza · Skit</figcaption>
            </figure>
            <img src={IMG('pizza-deal')} alt="Tuesday pizza deal post for Old Shawnee Pizza" loading="lazy" className="col-span-1 row-span-2 h-full w-full rounded-2xl object-cover max-md:hidden md:row-span-1" />
          </div>

          {tacoNaco?.testimonial && (
            <div className="mx-auto mt-16 max-w-4xl text-center md:mt-20">
              <p className="m-0 font-serif text-[clamp(1.6rem,2.8vw,2.5rem)] italic leading-[1.22] text-cream">
                “<E>{tacoNaco.testimonial.quote}</E>”
              </p>
              <p className="mt-5 text-sm text-cream/60">
                {tacoNaco.testimonial.name} · {tacoNaco.testimonial.role}
              </p>
              <dl className="m-0 mt-10 grid grid-cols-3 divide-x divide-cream/15 border-cream/15 border-y py-8">
                {[
                  { n: tacoNaco.metrics[1]?.number ?? '', l: 'followers across platforms' },
                  { n: tacoNaco.metrics[0]?.number ?? '', l: 'total impressions' },
                  { n: '1,000+', l: 'pieces of content' },
                ].map((m) => (
                  <div key={m.l} className="px-3">
                    <dt className="font-serif text-[clamp(2rem,4vw,3.4rem)] italic leading-none text-lime">{m.n}</dt>
                    <dd className="m-0 mt-2 text-xs text-cream/70 md:text-sm">{m.l}</dd>
                  </div>
                ))}
              </dl>
              <TransitionLink href="/work/taco-naco" className="mt-6 inline-block text-sm text-lime underline-offset-4 hover:underline">
                Read the Taco Naco KC story →
              </TransitionLink>
            </div>
          )}
        </div>
      </section>

      {/* ── What we do: bento of composed screens ──────────────────────── */}
      <section className="px-[var(--gutter)] py-16 md:py-24" style={{ background: 'var(--surface-page)' }}>
        <div className="mx-auto max-w-[var(--container-max)]">
          <div className="mb-10 grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
            <div>
              <Eyebrow className="mb-6">
                <E>What we do</E>
              </Eyebrow>
              <h2 className={H2} style={{ color: 'var(--teal-800)' }}>
                <E>
                  One team for <em className="font-serif italic">every part of social.</em>
                </E>
              </h2>
            </div>
            <p className="type-lead m-0" style={{ color: 'var(--text-body)' }}>
              <E>Shoot, edit, plan, post, reply and boost. Six jobs most restaurants split across three people, done by one team that only works in hospitality.</E>
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-6">
            {/* 1. Shoot */}
            <article className="relative overflow-hidden rounded-[1.75rem] bg-lime p-6 text-charcoal md:col-span-4 md:p-8">
              <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                <div>
                  <CardLabel icon={Camera}>Monthly shoots</CardLabel>
                  <CardTitle>
                    Photo and video, <em className="font-serif italic">in your kitchen.</em>
                  </CardTitle>
                  <p className="m-0 mt-3 text-[0.95rem] leading-relaxed opacity-80">
                    <E>A shot list built from your calendar: the dishes you need to sell, the room on a busy night, the people behind the pass.</E>
                  </p>
                </div>
                <div className="relative h-[17rem]">
                  <img src={IMG('chwf-photo')} alt="" loading="lazy" className="absolute top-0 right-6 h-[11rem] w-[9rem] rotate-[4deg] rounded-xl object-cover shadow-lg" />
                  <img src={IMG('pizza-photo')} alt="" loading="lazy" className="absolute right-0 bottom-0 h-[9rem] w-[11rem] -rotate-[3deg] rounded-xl object-cover shadow-lg" />
                  {shootReel && (
                    <div className="absolute top-6 left-[38%] w-[6.5rem] overflow-hidden rounded-[1rem] border-4 border-charcoal shadow-xl">
                      <LazyVideo src={shootReel.src} poster={shootReel.poster} className="aspect-[9/16] w-full object-cover" decorative />
                    </div>
                  )}
                  <div className="absolute bottom-3 left-0 w-[12rem] rounded-xl bg-white p-3 shadow-[0_14px_40px_rgba(4,47,52,0.25)]">
                    <p className="m-0 mb-2 text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">Shot list · Sat</p>
                    {['Wings, slow pour', 'Chef at the pass', 'Patio, golden hour', 'Catering trays'].map((s, i) => (
                      <p key={s} className="m-0 flex items-center gap-2 py-0.5 text-[0.78rem]">
                        <span className={`grid h-3.5 w-3.5 place-items-center rounded-[4px] ${i < 3 ? 'bg-green' : 'border border-charcoal/30'}`}>
                          {i < 3 && <Check aria-hidden="true" className="h-2.5 w-2.5 text-cream" strokeWidth={3} />}
                        </span>
                        <span className={i < 3 ? 'line-through opacity-60' : ''}>{s}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* 2. Reels */}
            <article className="relative overflow-hidden rounded-[1.75rem] bg-dark p-6 text-cream md:col-span-2 md:p-8">
              <CardLabel icon={Clapperboard}>Reels and short video</CardLabel>
              <CardTitle dark>
                Edited for how people <em className="font-serif text-lime italic">scroll.</em>
              </CardTitle>
              {editReel && (
                <div className="relative mx-auto mt-5 w-[8.5rem]">
                  <div className="overflow-hidden rounded-[1.3rem] border-[5px] border-cream/90">
                    <LazyVideo src={editReel.src} poster={editReel.poster} className="aspect-[9/16] w-full object-cover" decorative />
                  </div>
                  <span className="absolute top-4 -left-10 rounded-md bg-amber px-2 py-1 text-[0.7rem] font-semibold text-charcoal shadow">Hook · 0:01</span>
                  <span className="absolute bottom-16 -right-12 rounded-md bg-cream px-2 py-1 text-[0.7rem] text-charcoal shadow">“Crispy, every time”</span>
                  <div className="absolute inset-x-2 bottom-3 h-1 overflow-hidden rounded bg-white/30">
                    <span className="block h-full w-2/3 bg-lime" />
                  </div>
                </div>
              )}
            </article>

            {/* 3. Calendar */}
            <article className="overflow-hidden rounded-[1.75rem] bg-cream p-6 text-charcoal ring-1 ring-[rgba(4,47,52,0.1)] md:col-span-3 md:p-8">
              <CardLabel icon={CalendarDays}>Content calendar</CardLabel>
              <CardTitle>
                Planned around <em className="font-serif italic">what you need to sell.</em>
              </CardTitle>
              <Calendar />
            </article>

            {/* 4. Community */}
            <article className="overflow-hidden rounded-[1.75rem] bg-amber p-6 text-charcoal md:col-span-3 md:p-8">
              <CardLabel icon={MessagesSquare}>Posting and community</CardLabel>
              <CardTitle>
                Every comment and DM, <em className="font-serif italic">answered.</em>
              </CardTitle>
              <div className="mt-6 grid gap-2.5">
                <Comment who="maria.eats.kc" text="Is the patio dog friendly?? 🐶" />
                <Comment who="Your restaurant" text="Always! Water bowls are on us. See you this weekend 🌮" reply />
                <Comment who="jt_houston" text="Best birria in town, no contest." likes={48} />
                <Comment who="Your restaurant" text="That made our whole kitchen’s day. Thank you, JT!" reply />
              </div>
              <p className="m-0 mt-4 text-xs opacity-70">
                <E>Anything sensitive comes to you first.</E>
              </p>
            </article>

            {/* 5. Creators */}
            <article className="relative overflow-hidden rounded-[1.75rem] bg-green p-6 text-cream md:col-span-3 md:p-8">
              <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div>
                  <CardLabel icon={Users}>Local creators (UGC)</CardLabel>
                  <CardTitle dark>
                    Food creators who <em className="font-serif italic">visit and post.</em>
                  </CardTitle>
                  <p className="m-0 mt-3 text-[0.95rem] leading-relaxed opacity-80">
                    <E>Through Fork & Film, local creators book a visit, film their meal and post it to people who already follow them.</E>
                  </p>
                  <a href="https://forkandfilm.com" target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-lime underline-offset-4 hover:underline">
                    About Fork & Film <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
                <div className="relative mx-auto w-[10rem]">
                  {creatorReel && (
                    <div className="overflow-hidden rounded-[1.2rem] border-4 border-cream/90">
                      <LazyVideo src={creatorReel.src} poster={creatorReel.poster} className="aspect-[9/16] w-full object-cover" decorative />
                    </div>
                  )}
                  <div className="absolute -bottom-3 -left-14 w-[11rem] rounded-xl bg-cream p-3 text-charcoal shadow-xl">
                    <p className="m-0 text-[0.6rem] font-semibold tracking-[0.14em] text-muted uppercase">Creator visit · confirmed</p>
                    <p className="m-0 mt-1 text-[0.85rem] font-semibold">@kcfoodie · 38K</p>
                    <p className="m-0 text-[0.75rem] text-muted">Thu 7:00 pm · party of 2</p>
                  </div>
                </div>
              </div>
            </article>

            {/* 6. Boost */}
            <article className="relative overflow-hidden rounded-[1.75rem] bg-dark p-6 text-cream md:col-span-3 md:p-8">
              <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div>
                  <CardLabel icon={Rocket}>Boost what works</CardLabel>
                  <CardTitle dark>
                    Money behind posts that <em className="font-serif text-lime italic">already proved it.</em>
                  </CardTitle>
                  <p className="m-0 mt-3 text-[0.95rem] leading-relaxed opacity-80">
                    <E>When a post earns saves and shares on its own, a small budget puts it in front of people near your door.</E>
                  </p>
                  <TransitionLink href="/services/paid-media" className="mt-5 inline-flex text-sm font-semibold text-lime underline-offset-4 hover:underline">
                    Ads and Paid Media →
                  </TransitionLink>
                </div>
                <div className="relative mx-auto grid h-[15rem] w-[15rem] place-items-center">
                  {[100, 74, 48].map((s) => (
                    <span key={s} aria-hidden="true" className="absolute rounded-full border border-lime/40 bg-lime/[0.05]" style={{ width: `${s}%`, height: `${s}%` }} />
                  ))}
                  <div className="relative w-[7.5rem] overflow-hidden rounded-xl bg-white text-charcoal shadow-2xl">
                    <img src={IMG('ad-graphic')} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                    <p className="m-0 px-2 py-1.5 text-[0.6rem] text-muted">Sponsored · Book now</p>
                  </div>
                  <span className="absolute top-3 right-0 flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[0.7rem] font-semibold text-charcoal">
                    <MapPin aria-hidden="true" className="h-3 w-3" /> 3 mi
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Platforms: one shoot, every crop ───────────────────────────── */}
      <section className="bg-dark px-[var(--gutter)] py-16 md:py-24">
        <div className="mx-auto max-w-[var(--container-max)]">
          <div className="mb-10 grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
            <div>
              <Eyebrow className="mb-6" tone="on-dark">
                <E>Platform-native</E>
              </Eyebrow>
              <h2 className={H2} style={{ color: 'var(--cloud-300)' }}>
                <E>
                  One shoot, <em className="font-serif text-lime italic">every screen.</em>
                </E>
              </h2>
            </div>
            <p className="m-0 text-cream/70 md:text-[1.1rem]">
              <E>The same dish becomes different content for every place your guests look, because each platform rewards something different.</E>
            </p>
          </div>
          <div className="grid grid-cols-2 items-end gap-4 md:grid-cols-[0.8fr_1fr_1fr_1.6fr]">
            {[
              { name: 'Reels · TikTok · Shorts', crop: 'aspect-[9/16]', line: 'Trends, skits and close-ups that reach people who don’t follow you yet.' },
              { name: 'Instagram feed', crop: 'aspect-[4/5]', line: 'Carousels and posts that make your profile look like the place to be.' },
              { name: 'Facebook', crop: 'aspect-square', line: 'Events, offers and the regulars who still live there.' },
              { name: 'Google Business', crop: 'aspect-[16/10]', line: 'Fresh photos and weekly posts on the profile people see on Maps.' },
            ].map((p) => (
              <figure key={p.name} className="m-0">
                <div className={`relative overflow-hidden rounded-2xl ${p.crop}`}>
                  <img src={IMG('pizza-photo')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[0.7rem] text-cream backdrop-blur">{p.crop.replace('aspect-', '').replace(/[[\]]/g, '').replace('square', '1/1').replace('/', ':')}</span>
                </div>
                <figcaption className="mt-3">
                  <b className="block font-serif text-[1.35rem] font-normal italic text-lime">{p.name}</b>
                  <span className="mt-1 block text-sm leading-relaxed text-cream/70">
                    <E>{p.line}</E>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── How a month works: stepper on lime ─────────────────────────── */}
      <section className="bg-lime px-[var(--gutter)] py-16 md:py-20">
        <div className="mx-auto max-w-[var(--container-max)]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className={H2} style={{ color: 'var(--teal-800)' }}>
              <E>
                A 28-day cycle, <em className="font-serif italic">every month.</em>
              </E>
            </h2>
            <p className="m-0 max-w-sm text-charcoal/75">
              <E>You spend about one hour a month with us. We do the rest.</E>
            </p>
          </div>
          <ol className="relative m-0 grid list-none gap-6 p-0 sm:grid-cols-3 lg:grid-cols-6">
            <span aria-hidden="true" className="absolute top-[1.1rem] right-0 left-0 hidden h-px bg-charcoal/25 lg:block" />
            {MONTH.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-charcoal text-[0.8rem] font-semibold text-lime">{i + 1}</span>
                <p className="m-0 mt-4 text-[0.7rem] font-semibold tracking-[0.14em] text-charcoal/60 uppercase">{s.day}</p>
                <p className="m-0 mt-1 text-[1.2rem] leading-tight text-charcoal">
                  <E>{s.title}</E>
                </p>
                <p className="m-0 mt-1.5 text-sm leading-relaxed text-charcoal/75">
                  <E>{s.body}</E>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PurchaseFAQ heading="Questions owners ask about social." intro="If the answer depends on your restaurant, we’ll say so on the first call." items={FAQ} />

      <CTABanner
        eyebrow="LET’S TALK"
        headline={
          <>
            Make your feed <em>fill tables.</em>
          </>
        }
        body="Tell us what you need to sell this season. We’ll show you the content plan to get there."
        cta="Book a call"
        ctaHref="/contact"
        ctaCalLink={CAL_LINKS.intro}
      />
    </>
  )
}

function CardLabel({ icon: Icon, children }: { icon: typeof Camera; children: string }) {
  return (
    <p className="m-0 flex items-center gap-2 text-sm opacity-80">
      <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
      <E>{children}</E>
    </p>
  )
}

function CardTitle({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <h3 className="m-0 mt-3 text-[clamp(1.6rem,2.4vw,2.2rem)] font-normal leading-[1.08] tracking-[-0.02em]" style={{ color: dark ? 'var(--cloud-300)' : 'var(--teal-800)' }}>
      <E>{children}</E>
    </h3>
  )
}

function Comment({ who, text, reply = false, likes }: { who: string; text: string; reply?: boolean; likes?: number }) {
  return (
    <div className={`flex items-start gap-2.5 rounded-2xl bg-white/85 p-3 shadow-sm ${reply ? 'ml-8' : ''}`}>
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[0.65rem] font-semibold ${reply ? 'bg-dark text-lime' : 'bg-charcoal/10 text-charcoal'}`}>{reply ? 'A' : who[0]?.toUpperCase()}</span>
      <p className="m-0 flex-1 text-[0.85rem] leading-snug text-charcoal">
        <b className="mr-1.5 font-semibold">{who}</b>
        {text}
      </p>
      {likes ? (
        <span className="flex items-center gap-1 text-[0.7rem] text-muted">
          <Heart aria-hidden="true" className="h-3 w-3 fill-[#e1306c] text-[#e1306c]" />
          {likes}
        </span>
      ) : (
        <MessageCircle aria-hidden="true" className="h-3.5 w-3.5 text-muted" />
      )}
    </div>
  )
}

// A month view with the posts already placed on it.
const CAL_POSTS: Record<number, { img: string; tag: string }> = {
  3: { img: 'taco-tuesday', tag: 'Taco Tue' },
  6: { img: 'r:chicken tikka', tag: 'Reel' },
  9: { img: 'catering-promo', tag: 'Catering' },
  13: { img: 'happy-hour', tag: 'Happy hr' },
  17: { img: 'r:oysters day', tag: 'Event' },
  20: { img: 'lunch-promo', tag: 'Lunch' },
  24: { img: 'private-room', tag: 'Private' },
  27: { img: 'late-night', tag: 'Late night' },
}

function Calendar() {
  return (
    <div className="mt-6 rounded-2xl bg-white p-3 shadow-[0_14px_40px_rgba(4,47,52,0.12)]">
      <div className="mb-2 flex items-center justify-between px-1">
        <b className="text-[0.85rem] text-charcoal">May</b>
        <span className="rounded-full bg-lime px-2 py-0.5 text-[0.65rem] font-semibold text-charcoal">22 posts scheduled</span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[0.6rem] text-muted">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={`${d}${i}`}>{d}</span>
        ))}
        {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => {
          const post = CAL_POSTS[d]
          return (
            <div key={d} className="relative aspect-[4/3] overflow-hidden rounded-md bg-[rgba(4,47,52,0.05)]">
              {post && <Tile id={post.img} className="absolute inset-0 block h-full w-full" />}
              <span className={`absolute top-0.5 left-1 text-[0.55rem] ${post ? 'font-semibold text-white drop-shadow' : 'text-muted'}`}>{d}</span>
              {post && <span className="absolute inset-x-0 bottom-0 truncate bg-black/55 px-0.5 text-[0.5rem] text-white max-sm:hidden">{post.tag}</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
