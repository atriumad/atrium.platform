import { ArrowUpRight, BarChart3, Check, Heart, Mail, MapPin, Megaphone, Play, Plus, Search, Sparkles, Star } from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import ReelCarousel from '@/components/concepts/ReelCarousel'
import { CountUp, Reveal, ScrollRow, Scrub, ScrubText, type Step, StepsShow } from '@/components/concepts/Motion'
import LazyVideo from '@/components/media/LazyVideo'
import TransitionLink from '@/components/ui/TransitionLink'
import { clients } from '@/lib/clients'
import { CTA } from '@/lib/cta'
import { findReel, reelDelivery } from '@/lib/reels'
import { testimonials } from '@/lib/testimonials'
import { caseStudies } from '@/lib/work'

// Home page concept, sober version: white page, light grey cards, Atrium's dark teal and one
// accent (lime). No extra colors. Product-style: small interface mock-ups inside quiet cards,
// real client photos, short copy. A design study only; the live home page is app/page.tsx.
//
// One system:
//   color    white page · GREY cards · INK (dark teal) · lime, plus soft sky, peach, lilac and mint tints
//   photos   every card carries a real client photo; interface mock-ups sit on top of a photo, never alone
//   radius   PANEL 1.75rem · CARD 1.25rem · INNER 0.75rem
//   type     H1 · H2 (every section, second half in grey) · T3 (card titles) · BODY · SMALL · LABEL
//   pieces   Kicker (small label over a headline) · Btn (dark, lime or light) · Icon (square chip) · Head

export const metadata: Metadata = {
  title: 'Home concept (sober) — Atrium',
  robots: { index: false, follow: false },
}

const BENTO = 'https://cdn.atriumad.com/clients/ATRM/photos/home_bento'
const IMG = (name: string) => `/images/social/${name}.jpg`

const INK = '#042f34'
const GREY = '#f3f4f1'
const LINE = 'rgba(4,47,52,0.1)'
// Soft accents taken from the references. Used sparingly: one tinted card per row, never two side by side.
const SKY = '#d5e6f3'
const PEACH = '#f9dcc1'
const LILAC = '#ddd7f4'
const MINT = '#e2f3c6'

const WRAP = 'mx-auto max-w-[76rem] px-4 sm:px-6'
const GAP = 'mt-20 sm:mt-28'
const PANEL = 'rounded-[1.75rem]'
const CARD = 'rounded-[1.25rem]'
const INNER = 'rounded-[0.75rem]'
const H2 = 'm-0 text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.03em]'
const T3 = 'm-0 text-[1.2rem] font-medium leading-[1.15] tracking-[-0.02em]'
const BODY = 'm-0 text-[0.95rem] leading-relaxed text-[#042f34]/65'
const SMALL = 'text-[0.8rem] leading-snug'
const LABEL = 'text-[0.7rem] font-medium tracking-[0.04em]'
const MUTE = 'text-[#042f34]/40'
const SHADOW = 'shadow-[0_1px_2px_rgba(4,47,52,0.06),0_12px_32px_rgba(4,47,52,0.08)]'

function reel(match: string) {
  const src = findReel(match)
  return src ? { src, poster: reelDelivery(src).poster } : null
}

function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${LABEL} ${dark ? 'text-white/70' : 'text-[#042f34]/60'}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-lime" />
      {children}
    </span>
  )
}

function Btn({ href, children, tone = 'dark', external = false }: { href: string; children: ReactNode; tone?: 'dark' | 'lime' | 'light'; external?: boolean }) {
  const cls = `group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 font-medium no-underline transition-transform duration-200 hover:-translate-y-0.5 ${SMALL} ${
    tone === 'dark' ? 'bg-[#042f34] text-white' : tone === 'lime' ? 'bg-lime text-[#042f34]' : 'bg-white text-[#042f34] ring-1 ring-[#042f34]/10'
  }`
  const inner = (<>{children}<ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-45" /></>)
  return external ? <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a> : <TransitionLink href={href} className={cls}>{inner}</TransitionLink>
}

function Icon({ children }: { children: ReactNode }) {
  return <span className={`grid h-9 w-9 place-items-center bg-white text-[#042f34] ${INNER} ${SHADOW}`}>{children}</span>
}

/** Section header. `center` is used where the grid below is symmetric; otherwise headline left, note right. */
function Head({ kicker, children, note, center = false }: { kicker: string; children: ReactNode; note?: string; center?: boolean }) {
  return center ? (
    <Reveal stagger={0.08} className="mx-auto mb-12 flex max-w-[40rem] flex-col items-center text-center">
      <Kicker>{kicker}</Kicker>
      <h2 className={`${H2} mt-4`}>{children}</h2>
      {note && <p className={`${BODY} mt-4 max-w-[30rem]`}>{note}</p>}
    </Reveal>
  ) : (
    <Reveal stagger={0.1} className="mb-12 grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
      <div>
        <Kicker>{kicker}</Kicker>
        <h2 className={`${H2} mt-4 max-w-[18ch]`}>{children}</h2>
      </div>
      {note && <p className={`${BODY} md:max-w-[26rem] md:justify-self-end`}>{note}</p>}
    </Reveal>
  )
}

/** An engine card: a real photo with a small interface mock-up laid over it. Every engine uses this. */
function Feature({ icon, tag, title, body, tone = GREY, photo, alt = '', children }: { icon: ReactNode; tag: string; title: string; body: string; tone?: string; photo: string; alt?: string; children?: ReactNode }) {
  return (
    <div className={`flex flex-col p-5 ${CARD}`} style={{ background: tone }}>
      <div className="flex items-center gap-3"><Icon>{icon}</Icon><span className={`${LABEL} text-[#042f34]/60`}>{tag}</span></div>
      <h3 className={`${T3} mt-5`}>{title}</h3>
      <p className={`${BODY} mt-2 !text-[0.88rem]`}>{body}</p>
      <div className={`group relative mt-6 h-72 overflow-hidden ${INNER}`}>
        <img src={photo} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        {children && <div className={`absolute inset-x-3 bottom-3 bg-white/95 p-3 backdrop-blur ${INNER} ${SHADOW}`}>{children}</div>}
      </div>
    </div>
  )
}

const Stars = () => (<span className="flex gap-0.5">{[0, 1, 2, 3, 4].map((s) => (<Star key={s} className="h-3 w-3 fill-[#042f34] text-[#042f34]" />))}</span>)

const PLATFORM = [
  { t: 'One live view', d: 'Reach, calls, bookings and sales, updated without waiting for a report.' },
  { t: 'Your market and competitors', d: 'Who lives within 5 miles and how you compare, week by week.' },
  { t: 'From seen, to visited, to booked', d: 'Follow a guest from the first post they saw to the table they took.' },
]

// "Your team" section: what it is like to work with Atrium. Each row swaps the picture beside it.
const STEPS: Step[] = [
  { day: 'Creative', title: 'In-house creative and ideation', body: 'Concepts, scripts and campaigns come from our own team. Nothing is outsourced.', img: `${BENTO}/hf_20260814_193524_bdfb6f8a-d155-47fa-85ba-78268bf599c5_min.webp`, alt: 'A camera crew filming a chef plating', icon: 'idea' },
  { day: 'One contact', title: 'A dedicated account manager', body: 'One person who knows your restaurant and answers for the work.', img: `${BENTO}/DSC06328.jpg`, alt: 'Three plated dishes on a marble table', icon: 'person' },
  { day: 'Any day', title: 'Message or call us directly', body: 'No waiting for the monthly review. Send a message and it moves.', img: `${BENTO}/hf_20260814_191805_04781e92-1d07-419d-907e-aec6490112c2_min.webp`, alt: 'A phone showing a restaurant story', icon: 'chat' },
  { day: 'Guidance', title: 'Market guidance', body: 'What is working near you, what competitors are doing and what to do next.', img: `${BENTO}/hf_20260814_192354_2dcf196c-f797-434e-a9eb-3b64a9c68601_min.webp`, alt: 'A roadside billboard carrying the brand at dusk', icon: 'compass' },
]

const TEAM = ['Creative director', 'Videographers', 'Editors', 'Marketing coordinators', 'Account manager']

// Hero: the reels that turn past the phone, in order.
const HERO_REELS = ['chicken tikka', 'brunch coffee', 'oysters day', 'rush order skit', 'pov asmr 1', 'exotic drinks', 'build a bowl', 'dinner on the patio', 'compilation ambience 2']

// The moving gallery: two rows that slide in opposite directions as the page scrolls.
// "r:" marks a reel; two reels in each row play, the rest show a still frame, to keep the page light.
const ROW_A = ['r:chicken tikka', 'catering', 'r:brunch coffee', 'happy-hour', 'r:oysters day', 'taco-naco', 'r:pov asmr 1', 'date-night', 'r:exotic drinks', 'pizza-deal']
const ROW_B = ['late-night', 'r:rush order skit', 'valentines', 'r:build a bowl', 'now-open', 'r:dinner on the patio', 'wing-day', 'r:house or ranch', 'save-the-date', 'r:compilation ambience 2']

function GalleryTile({ id, play }: { id: string; play: boolean }) {
  if (!id.startsWith('r:')) return <img src={IMG(id)} alt="" loading="lazy" className={`aspect-[4/5] h-full w-auto object-cover ${INNER}`} />
  const r = reel(id.slice(2))
  if (!r) return null
  return (
    <span className={`relative block aspect-[9/16] h-full overflow-hidden ${INNER}`}>
      {play ? <LazyVideo src={r.src} poster={r.poster} className="h-full w-full object-cover" decorative /> : r.poster && <img src={r.poster} alt="" loading="lazy" className="h-full w-full object-cover" />}
      <span className={`absolute top-2 left-2 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-white backdrop-blur ${LABEL}`}><Play className="h-2.5 w-2.5 fill-white" />Reel</span>
    </span>
  )
}

const QUESTIONS = [
  { q: 'How long until we are up and running?', a: 'The first 28 days: we learn your restaurant, set up tracking, lock the plan and do the first shoot. You see the full schedule before any work begins.' },
  { q: 'Do you work with a single location?', a: 'Yes. We work with strong single restaurants as well as groups with several locations.' },
  { q: 'Is ad spend included in the fee?', a: 'No. Ad spend is separate and goes straight to the platforms. We recommend the budget and you approve it.' },
  { q: 'Who approves the content?', a: 'You do. You see the month’s calendar and the finished posts first. Nothing goes live without your OK.' },
  { q: 'How do I know it is working?', a: 'Your dashboard shows reach, calls, bookings and sales from email, and each month’s report explains what changed and why.' },
]

export default function HomeSober() {
  const heroReels = HERO_REELS.flatMap((m) => { const x = reel(m); return x ? [x] : [] })
  const study = (slug: string) => caseStudies.find((c) => c.slug === slug)
  const work = [
    { s: study('taco-naco'), stat: '23K followers', img: IMG('taco-naco-2'), cap: 'dark' },
    { s: study('chick-in-waffle'), stat: '$74K+ from email', img: IMG('chwf-photo'), cap: 'lime' },
    { s: study('taha'), stat: '4+ sold-out events', img: IMG('taha-lifestyle'), cap: 'sky' },
    { s: study('don-chuys'), stat: '7,200+ followers', img: IMG('whole-table'), cap: 'peach' },
  ]
  const cover = (slug: string) => { const c = study(slug)?.coverImageId; return c?.startsWith('http') ? c : undefined }
  const quotes = testimonials.filter((t) => t.photo).slice(0, 3)
  const allLogos = clients.flatMap((c) => (typeof c === 'string' ? [] : [c]))

  return (
    <div className="hs bg-white" style={{ color: INK }}>
      <style>{`
        .hs h1, .hs h2, .hs h3 { color: inherit; }
        .hs details[open] .hs-plus { transform: rotate(45deg); }
        .hs summary::-webkit-details-marker { display: none; }
        @keyframes hs-slide { to { transform: translateX(-50%) } }
        .hs-logos { animation: hs-slide 45s linear infinite; }
        .hs-logos:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .hs-logos { animation: none } }
      `}</style>

      {/* ── Hero: dark panel, centered line, phone with a client reel ──── */}
      <section className="hs-hero relative overflow-hidden pt-14 text-center text-white" style={{ background: INK }}>
        <div className={`${WRAP} relative pt-10 sm:pt-12`}>
          <div aria-hidden="true" className="absolute bottom-[-30%] left-1/2 h-[70%] w-[60%] -translate-x-1/2 rounded-full bg-lime opacity-25 blur-[110px]" />
          <Reveal stagger={0.1} className="relative mx-auto flex max-w-[52rem] flex-col items-center">
            <Kicker dark>Creative and performance marketing for hospitality</Kicker>
            <h1 className="mt-5 mb-0 text-[clamp(2.4rem,5.4vw,4.2rem)] font-medium leading-[1.03] tracking-[-0.04em]">
              You handle the experience. <span className="block text-lime">We fill the tables.</span>
            </h1>
            <p className="mt-5 mb-0 max-w-[32rem] text-[1rem] leading-relaxed text-white/70">Creative that makes people hungry. Performance that turns it into bookings. One team, one monthly system, one platform to see it all.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Btn external href={CTA.primary.href} tone="lime">{CTA.primary.label}</Btn>
              <Btn href="/work" tone="light">See the work</Btn>
            </div>
            <p className={`mt-5 mb-0 flex items-center gap-2 text-white/60 ${SMALL}`}>
              <span className="flex">{quotes.map((q, i) => (<img key={q.company} src={q.photo} alt="" className={`h-6 w-6 rounded-full border border-[#042f34] object-cover object-top ${i ? '-ml-2' : ''}`} />))}</span>
              Trusted by 15+ hospitality brands
            </p>
          </Reveal>

          {/* A belt of reels turns past the phone; each one lands inside it and plays. */}
          <Reveal delay={0.35} from={{ y: 120, opacity: 0 }} className="mt-9">
            <ReelCarousel reels={heroReels}>
              <div className={`absolute right-2.5 bottom-3 left-2.5 bg-white p-3 text-left text-[#042f34] ${INNER}`}>
                <div className={`${LABEL} ${MUTE}`}>This month</div>
                <div className="mt-1 flex items-end justify-between"><CountUp value="2.47M" className="text-[1.3rem] font-medium tracking-[-0.03em]" /><span className={`rounded-full bg-lime px-2 py-0.5 max-sm:hidden ${LABEL}`}>impressions</span></div>
              </div>
            </ReelCarousel>
          </Reveal>
        </div>
      </section>

      {/* Logos slide past in one line. */}
      <section className={`${WRAP} mt-6`}>
        <div className={`overflow-hidden py-3 ${CARD}`} style={{ background: GREY, maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}>
          <div className="hs-logos flex w-max items-center">
            {[...allLogos, ...allLogos].map((c, i) => (
              <div key={`${c.name}-${i}`} className="grid h-14 w-44 place-items-center px-6"><img src={c.logo} alt={i < allLogos.length ? c.name : ''} className="max-h-8 w-auto max-w-full object-contain opacity-70 brightness-0" /></div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About: one statement, three proof cards ───────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <div className={`flex items-start justify-between gap-6 ${SMALL} ${MUTE}`}>
          <span className="font-serif text-[0.95rem] italic">| About Atrium |</span>
          <span className="max-w-[16rem] text-right">One team for the whole job, so you never brief your business twice.</span>
        </div>
        <p className="mt-8 mb-0 max-w-[58rem] text-[clamp(1.5rem,2.9vw,2.3rem)] font-medium leading-[1.22] tracking-[-0.025em]">
          <ScrubText text="Atrium is creative and performance marketing for hospitality. The creative side shoots and posts what makes people crave you. The performance side turns that attention into searches, bookings and repeat visits. One team runs both, on one platform." />
        </p>
        <Reveal stagger={0.12} className="mt-12 grid gap-4 md:grid-cols-3">
          <div className={`relative min-h-[22rem] overflow-hidden ${CARD}`}>
            <Scrub className="absolute inset-x-0 -inset-y-[12%]" from={{ yPercent: -8 }} to={{ yPercent: 8 }}><img src={`${BENTO}/hf_20260813_164755_d9e5278d-7df6-4814-8113-08c1d2a474db.jpg`} alt="A guest reading a message on his phone" loading="lazy" className="h-full w-full object-cover" /></Scrub>
            <div className={`absolute right-3 bottom-3 left-3 bg-white p-4 ${INNER}`}>
              <CountUp value="15+" className="block font-serif text-[2rem] italic leading-none" />
              <p className={`m-0 mt-2 text-[#042f34]/65 ${SMALL}`}>hospitality brands run their marketing with Atrium.</p>
            </div>
          </div>
          <div className={`flex min-h-[22rem] flex-col p-3 ${CARD}`} style={{ background: LILAC }}>
            <div className={`relative min-h-[10rem] flex-1 overflow-hidden ${INNER}`}>
              <img src="/testimonials/old-shawnee.jpg" alt="William Walker, Old Shawnee Pizza" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
              <span className={`absolute top-2 left-2 rounded-full bg-white px-2.5 py-1 ${LABEL}`}>In their words</span>
            </div>
            <div className="p-2 pt-4">
              <p className="m-0 text-[1.15rem] leading-snug tracking-[-0.01em]">“More than an agency we hired, <span className="font-serif italic">they’re a partner we trust.</span>”</p>
              <p className={`m-0 mt-2 text-[#042f34]/60 ${SMALL}`}>William Walker, Old Shawnee Pizza</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className={`relative flex min-h-[14rem] flex-1 flex-col justify-end overflow-hidden ${CARD}`}>
              <img src={cover('chick-in-waffle') ?? IMG('chwf-photo')} alt="Chick-in-Waffle" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className={`relative m-3 flex items-end justify-between bg-white p-4 ${INNER}`}>
                <span><span className={`${LABEL} text-[#042f34]/60`}>Sales from email, Chick-in-Waffle</span><CountUp value="$74K+" className="mt-1 block font-serif text-[2rem] italic leading-none" /></span>
                <Icon><Mail className="h-4 w-4" /></Icon>
              </div>
            </div>
            <div className={`flex flex-wrap items-center justify-between gap-3 p-3 pr-4 text-white ${CARD}`} style={{ background: INK }}>
              <span className="flex items-center gap-3">
                <img src={IMG('taha-lifestyle')} alt="" loading="lazy" className={`h-12 w-12 object-cover ${INNER}`} />
                <span><CountUp value="5.24M+" className="block text-[1.5rem] font-medium leading-none tracking-[-0.03em]" /><span className={`text-white/60 ${LABEL}`}>impressions, T’ÄHÄ</span></span>
              </span>
              <Btn external href={CTA.primary.href} tone="lime">{CTA.primary.label}</Btn>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── The work in motion: two rows that slide as you scroll ─────── */}
      <section className={`${GAP} overflow-hidden`}>
        <div className={WRAP}>
          <Head center kicker="Creative" note="Reels, photos and designed posts, all shot and made for our clients. Scroll and it moves.">
            The work, <span className={MUTE}>in motion.</span>
          </Head>
        </div>
        <div className="flex flex-col gap-4">
          <ScrollRow className="h-[16rem] gap-4 pl-4 sm:h-[22rem]">{ROW_A.map((id, i) => (<GalleryTile key={id} id={id} play={i < 3} />))}</ScrollRow>
          <ScrollRow reverse className="h-[16rem] gap-4 pl-4 sm:h-[22rem]">{ROW_B.map((id, i) => (<GalleryTile key={id} id={id} play={i > 0 && i < 4} />))}</ScrollRow>
        </div>
        <div className="mt-10 flex justify-center"><Btn href="/work" tone="light">See all the work</Btn></div>
      </section>

      {/* ── Six engines: quiet cards, each with a small mock-up ───────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head center kicker="One system, six engines" note="Six jobs every restaurant has to get done. We run all of them together, so each one feeds the next.">
          Creative that earns attention. <span className={MUTE}>Performance that fills tables.</span>
        </Head>
        <Reveal stagger={0.08} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Feature icon={<Search className="h-4 w-4" />} tag="Discoverability" title="Found when they’re hungry" body="Google profile, local search and a site that turns a search into a visit." photo={`${BENTO}/hf_20260814_191805_04781e92-1d07-419d-907e-aec6490112c2_min.webp`} alt="A phone in a jacket pocket showing a restaurant story">
            <div className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[#042f34]/60 ${SMALL}`} style={{ background: GREY }}><Search className="h-3.5 w-3.5" />best brunch near me</div>
            <div className="mt-2.5 flex items-center gap-3">
              <span className={`grid h-9 w-9 shrink-0 place-items-center bg-[#042f34] text-white ${INNER}`}><MapPin className="h-4 w-4" /></span>
              <div className={`flex-1 ${SMALL}`}><b className="block font-medium">Your restaurant</b><span className="flex items-center gap-1.5 text-[#042f34]/60">4.8 <Stars /> · 0.3 mi</span></div>
              <span className={`rounded-full bg-lime px-2 py-0.5 ${LABEL}`}>Open now</span>
            </div>
          </Feature>
          <Feature tone={SKY} icon={<Sparkles className="h-4 w-4" />} tag="Attention" title="Posts that make people hungry" body="Reels, photos and daily posting, shot in your kitchen every month." photo={`${BENTO}/hf_20260814_193524_bdfb6f8a-d155-47fa-85ba-78268bf599c5_min.webp`} alt="A camera crew filming a chef plating">
            <div className="flex items-center gap-2">
              {['taco-naco', 'chef-dishes', 'pizza-photo', 'chwf-photo'].map((n) => (<img key={n} src={IMG(n)} alt="" loading="lazy" className={`aspect-square w-0 flex-1 object-cover ${INNER}`} />))}
            </div>
            <div className={`mt-2 flex items-center justify-between ${SMALL}`}><span className="font-medium">This month’s shoot</span><span className={MUTE}>shot on location</span></div>
          </Feature>
          <Feature icon={<Megaphone className="h-4 w-4" />} tag="Growth" title="Ads that send people to book" body="Paid campaigns built on content that already works, pointed at orders." photo={IMG('taha-lifestyle')} alt="Guests at a table at T’ÄHÄ">
            <div className="flex items-center justify-between gap-3">
              <span className={SMALL}><span className={MUTE}>Sponsored</span><b className="block font-medium">Dinner for two, this week</b></span>
              <span className={`shrink-0 rounded-full bg-[#042f34] px-3 py-1.5 text-white ${SMALL}`}>Book now</span>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t pt-2.5" style={{ borderColor: LINE }}><span className={`${LABEL} ${MUTE}`}>Click rate on paid social, AAHAA</span><CountUp value="4.18%" className="text-[1.05rem] font-medium tracking-[-0.02em]" /></div>
          </Feature>
          <Feature tone={PEACH} icon={<Star className="h-4 w-4" />} tag="Reputation" title="Every review answered" body="More five-star reviews, and problems caught before they go public." photo={cover('old-shawnee-pizza') ?? IMG('pizza-photo')} alt="Pizza at Old Shawnee Pizza">
            <div className="flex items-center justify-between"><Stars /><span className={`${LABEL} ${MUTE}`}>Google review</span></div>
            <p className={`m-0 mt-1.5 ${SMALL}`}>“Great pizza and better service. Lunch specials are fire.”</p>
            <div className={`mt-2.5 flex items-center gap-2 px-2.5 py-2 ${INNER} ${SMALL}`} style={{ background: GREY }}><Check className="h-3.5 w-3.5 shrink-0" />Thank you! See you at lunch this week.</div>
          </Feature>
          <Feature icon={<Heart className="h-4 w-4" />} tag="Retention" title="First visit into a regular" body="Email and text that bring guests back, the highest-return channel there is." photo={cover('don-chuys') ?? IMG('whole-table')} alt="A full table at Don Chuy’s">
            <div className={`flex items-center gap-2 ${SMALL} ${MUTE}`}><Mail className="h-3.5 w-3.5" />From your restaurant · now</div>
            <div className="mt-1.5 flex items-center justify-between gap-3">
              <span className={SMALL}><b className="block text-[0.92rem] font-medium">We miss you. Your table’s waiting.</b><span className="text-[#042f34]/65">Dessert is on us this week.</span></span>
              <span className={`shrink-0 rounded-full bg-lime px-3 py-1.5 ${SMALL}`}>Book a table</span>
            </div>
          </Feature>
          <Feature tone={MINT} icon={<BarChart3 className="h-4 w-4" />} tag="Reporting" title="Revenue, not vanity" body="One dashboard and a monthly report that explains what changed and why." photo={cover('hotel-kc') ?? IMG('private-room')} alt="Hotel Kansas City">
            <div className="flex items-end justify-between gap-4">
              <span><span className={`${LABEL} ${MUTE}`}>Google reach, T’ÄHÄ</span><CountUp value="537K" className="block text-[1.3rem] font-medium leading-tight tracking-[-0.03em]" /><span className={`rounded-full bg-lime px-2 py-0.5 ${LABEL}`}>+508%</span></span>
              <Reveal stagger={0.06} delay={0.3} from={{ scaleY: 0, transformOrigin: 'bottom' }} to={{ scaleY: 1 }} className="flex h-16 flex-1 items-end gap-1">
                {[30, 36, 52, 50, 74, 62, 82, 100].map((h, j) => (<span key={j} className="flex-1 rounded-t-[3px]" style={{ height: `${h}%`, background: j === 7 ? INK : 'rgba(4,47,52,0.14)' }} />))}
              </Reveal>
            </div>
          </Feature>
        </Reveal>
      </section>

      {/* ── The platform: one live view of all six engines ────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <div className={`grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] ${PANEL}`} style={{ background: GREY }}>
          <Reveal stagger={0.08}>
            <Kicker>The Atrium platform</Kicker>
            <h2 className={`${H2} mt-4`}>One place to see <span className={MUTE}>what your marketing brings in.</span></h2>
            <p className={`${BODY} mt-4 max-w-[26rem]`}>Every client gets a login. The six engines sit side by side, so you always know what we did, what it reached and what it turned into.</p>
            <ul className="mt-6 mb-7 flex list-none flex-col gap-3 p-0">
              {PLATFORM.map((x) => (
                <li key={x.t} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime"><Check className="h-3 w-3" /></span><span className={SMALL}><b className="font-medium">{x.t}</b><span className="block text-[#042f34]/60">{x.d}</span></span></li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Btn external href="https://grader.atriumad.com">Get your free marketing score</Btn>
            </div>
          </Reveal>

          {/* Dashboard mock-up. Layout is illustrative; the figures shown are from client case studies. */}
          <div className={`relative overflow-hidden p-4 sm:p-8 ${CARD}`} style={{ background: SKY }}>
          <Scrub className="absolute inset-x-0 -inset-y-[10%]" from={{ yPercent: -6 }} to={{ yPercent: 6 }}><img src={cover('jerusalem-cafe') ?? IMG('whole-table')} alt="Dishes at Jerusalem Cafe" loading="lazy" className="h-full w-full object-cover" /></Scrub>
          <Reveal from={{ y: 60, opacity: 0, scale: 0.96 }} to={{ y: 0, opacity: 1, scale: 1 }} className={`relative grid overflow-hidden bg-white sm:grid-cols-[10.5rem_1fr] ${CARD} ${SHADOW}`}>
            <div className="border-r p-4 max-sm:hidden" style={{ borderColor: LINE }}>
              <img src="/logos/atrium-wordmark.svg" alt="" className="h-4 w-auto brightness-0" />
              <div className={`mt-6 mb-2 ${LABEL} ${MUTE}`}>Engines</div>
              <ul className={`m-0 flex list-none flex-col gap-1 p-0 ${SMALL}`}>
                {['Discoverability', 'Attention', 'Growth', 'Reputation', 'Retention', 'Reporting'].map((e, i) => (
                  <li key={e} className={`flex items-center gap-2 px-2.5 py-2 ${INNER} ${i === 5 ? 'bg-[#042f34] text-white' : ''}`}><span className={`h-1.5 w-1.5 rounded-full ${i === 5 ? 'bg-lime' : 'bg-[#042f34]/25'}`} />{e}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between"><span className="text-[1.05rem] font-medium tracking-[-0.02em]">This month</span><span className={`rounded-full px-2.5 py-1 ${LABEL}`} style={{ background: GREY }}>Last 28 days</span></div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[{ n: '2.47M', l: 'Impressions' }, { n: '43.2K', l: 'Google actions' }, { n: '$74K+', l: 'Email sales' }].map((m) => (
                  <div key={m.l} className={`p-3 ${INNER}`} style={{ background: GREY }}><CountUp value={m.n} className="block text-[clamp(1rem,1.8vw,1.35rem)] font-medium tracking-[-0.03em]" /><div className={`${LABEL} ${MUTE}`}>{m.l}</div></div>
                ))}
              </div>
              <div className={`mt-2 p-4 ${INNER}`} style={{ background: GREY }}>
                <div className="flex items-center justify-between"><span className={`${SMALL} font-medium`}>Customer signals</span><span className={`${LABEL} ${MUTE}`}>from seen, to visited, to booked</span></div>
                <Reveal stagger={0.15} delay={0.4} from={{ scaleX: 0, transformOrigin: 'left' }} to={{ scaleX: 1 }} className="mt-4 flex flex-col gap-2">
                  {[{ l: 'Seen', w: 100, c: 'rgba(4,47,52,0.16)' }, { l: 'Visited', w: 58, c: 'rgba(4,47,52,0.45)' }, { l: 'Booked', w: 27, c: INK }].map((f) => (
                    <div key={f.l} className="flex items-center gap-3"><span className={`w-12 ${LABEL}`}>{f.l}</span><span className="h-6 rounded-[5px]" style={{ width: `${f.w}%`, background: f.c }} /></div>
                  ))}
                </Reveal>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className={`flex items-center justify-between p-3 ${INNER}`} style={{ background: GREY }}><span className={SMALL}><b className="block font-medium">Your market</b><span className={MUTE}>within 5 miles</span></span><MapPin className="h-4 w-4" /></div>
                <div className={`flex items-center justify-between p-3 ${INNER}`} style={{ background: GREY }}><span className={SMALL}><b className="block font-medium">Competitors</b><span className={MUTE}>week by week</span></span><BarChart3 className="h-4 w-4" /></div>
              </div>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      {/* ── Your team: in-house creative, direct access ───────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head kicker="Your team" note="A fractional marketing department: the people a restaurant group would hire in-house, working on your brand every week. Planned on a 28-day cycle, reachable any day.">
          Like your own creative team. <span className={MUTE}>Without the hiring.</span>
        </Head>
        <div className={`p-4 ${PANEL}`} style={{ background: GREY }}>
          <StepsShow steps={STEPS}>
            <div className={`absolute right-3 bottom-3 left-3 bg-white/90 p-4 backdrop-blur ${INNER}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[1.05rem] font-medium tracking-[-0.02em]">A full team at your service</span>
                <Btn external href={CTA.primary.href}>{CTA.primary.label}</Btn>
              </div>
              <ul className={`mt-3 mb-0 flex list-none flex-wrap gap-1.5 p-0 ${LABEL}`}>
                {TEAM.map((t) => (<li key={t} className="rounded-full bg-[#f3f4f1] px-2.5 py-1">{t}</li>))}
              </ul>
            </div>
          </StepsShow>
        </div>
      </section>

      {/* ── Client results: photo cards with a caption block ──────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head center kicker="Client results">
          Real restaurants. <span className={MUTE}>Real numbers.</span>
        </Head>
        <Reveal stagger={0.1} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {work.map(({ s, stat, img, cap }) => s && (
            <TransitionLink key={s.slug} href={`/work/${s.slug}`} className={`group relative block aspect-[3/4] overflow-hidden no-underline ${CARD}`}>
              <img src={s.coverImageId?.startsWith('http') ? s.coverImageId : img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: s.coverPosition }} />
              <div className={`absolute inset-x-0 bottom-0 flex h-[4.6rem] flex-col justify-center px-4 ${cap === 'dark' ? 'bg-[#042f34] text-white' : cap === 'lime' ? 'bg-lime text-[#042f34]' : cap === 'sky' ? 'bg-[#d5e6f3] text-[#042f34]' : 'bg-[#f9dcc1] text-[#042f34]'}`}>
                <div className="flex items-center justify-between gap-2"><h3 className={`${T3} truncate !text-[1.05rem]`}>{s.client}</h3><ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:rotate-45" /></div>
                <p className={`m-0 mt-1 truncate opacity-70 ${SMALL}`}>{stat}</p>
              </div>
            </TransitionLink>
          ))}
        </Reveal>
        <div className="mt-8 flex justify-center"><Btn href="/work" tone="light">All case studies</Btn></div>
      </section>

      {/* ── Owners: photo left, quote right ───────────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head kicker="In their words" note="Owners, chefs and operators across Kansas City, in their words and not ours.">
          Trusted by owners <span className={MUTE}>who want more than views.</span>
        </Head>
        <Reveal stagger={0.12} className="flex flex-col gap-4">
          {quotes.map((q, qi) => (
            <figure key={q.company} className={`m-0 grid gap-5 p-4 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-8 ${CARD}`} style={{ background: [SKY, GREY, PEACH][qi] ?? GREY }}>
              <img src={q.photo} alt="" loading="lazy" className={`aspect-square w-full object-cover max-sm:aspect-[16/10] ${INNER}`} style={{ objectPosition: q.focal ?? 'center top' }} />
              <div className="pr-4 max-sm:px-1 max-sm:pb-2">
                <span aria-hidden="true" className={`font-serif text-[2.2rem] leading-none ${MUTE}`}>“</span>
                <blockquote className="m-0 max-w-[46rem] text-[1.05rem] leading-relaxed">{q.quote}</blockquote>
                <figcaption className={`mt-4 flex flex-wrap items-center justify-between gap-2 ${SMALL}`}><span><b className="font-medium">{q.author}</b></span><span className={MUTE}>{q.company}</span></figcaption>
              </div>
            </figure>
          ))}
        </Reveal>
      </section>

      {/* ── Questions ─────────────────────────────────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <Kicker>Before we start</Kicker>
              <h2 className={`${H2} mt-4`}>Questions owners <span className={MUTE}>ask first.</span></h2>
              <p className={`${BODY} mt-4 max-w-[22rem]`}>Clear scope, clear ownership, clear measurement.</p>
            </div>
            <div className={`p-3 ${CARD}`} style={{ background: MINT }}>
              <img src={`${BENTO}/hf_20260814_193524_bdfb6f8a-d155-47fa-85ba-78268bf599c5_min.webp`} alt="The Atrium crew filming in a kitchen" loading="lazy" className={`aspect-[16/9] w-full object-cover ${INNER}`} />
              <div className="p-2 pt-4">
                <h3 className={T3}>Still have questions?</h3>
                <p className={`${BODY} mt-2 mb-4 !text-[0.88rem]`}>Thirty minutes on a call, straight answers.</p>
                <Btn external href={CTA.primary.href}>{CTA.primary.label}</Btn>
              </div>
            </div>
          </div>
          <Reveal stagger={0.07} className="flex flex-col gap-2">
            {QUESTIONS.map((f, i) => (
              <details key={f.q} open={i === 0} className={`px-5 py-4 ${INNER}`} style={{ background: GREY }}>
                <summary className="flex cursor-pointer list-none items-center gap-4">
                  <span className={`w-6 ${LABEL} ${MUTE}`}>0{i + 1}</span>
                  <h3 className={`${T3} flex-1 !text-[1.02rem]`}>{f.q}</h3>
                  <Plus aria-hidden="true" className="hs-plus h-4 w-4 shrink-0 transition-transform duration-300" />
                </summary>
                <p className={`${BODY} mt-3 pl-10 !text-[0.9rem]`}>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Closing ───────────────────────────────────────────────────── */}
      <section className={`${GAP} relative overflow-hidden text-center text-white`} style={{ background: INK }}>
        <div className={`${WRAP} relative py-20 sm:py-32`}>
          <div aria-hidden="true" className="absolute top-[-60%] left-1/2 h-full w-[60%] -translate-x-1/2 rounded-full bg-lime opacity-20 blur-[90px]" />
          <div aria-hidden="true" className="absolute inset-y-0 left-[2%] flex items-center gap-4 max-lg:hidden">
            <Scrub from={{ y: 50 }} to={{ y: -50 }}><img src={IMG('whole-table')} alt="" loading="lazy" className={`aspect-[4/5] w-36 -rotate-6 object-cover xl:w-44 ${INNER}`} /></Scrub>
            <Scrub from={{ y: -30 }} to={{ y: 40 }}><img src={IMG('chwf-photo')} alt="" loading="lazy" className={`mt-24 aspect-[4/5] w-28 rotate-3 object-cover xl:w-36 ${INNER}`} /></Scrub>
          </div>
          <div aria-hidden="true" className="absolute inset-y-0 right-[2%] flex items-center gap-4 max-lg:hidden">
            <Scrub from={{ y: -30 }} to={{ y: 40 }}><img src={IMG('pizza-photo')} alt="" loading="lazy" className={`mt-24 aspect-[4/5] w-28 -rotate-3 object-cover xl:w-36 ${INNER}`} /></Scrub>
            <Scrub from={{ y: 50 }} to={{ y: -50 }}><img src={IMG('taha-lifestyle')} alt="" loading="lazy" className={`aspect-[4/5] w-36 rotate-6 object-cover xl:w-44 ${INNER}`} /></Scrub>
          </div>
          <Reveal stagger={0.1} className="relative mx-auto flex max-w-[36rem] flex-col items-center">
            <Kicker dark>Join 15+ hospitality brands</Kicker>
            <h2 className={`${H2} mt-4`}>Ready for a full house <span className="text-lime">on a Tuesday?</span></h2>
            <p className="mt-4 mb-7 max-w-[28rem] text-[0.98rem] leading-relaxed text-white/70">A 30-minute call. We look at your restaurant, show you the system and tell you honestly if we’re a fit.</p>
            <Btn external href={CTA.primary.href} tone="lime">{CTA.primary.label}</Btn>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
