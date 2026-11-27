import { ArrowUpRight, BarChart3, Check, Heart, MapPin, Megaphone, Play, Search, Sparkles, Star } from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import LazyVideo from '@/components/media/LazyVideo'
import { PillCTA } from '@/components/ui/PillCTA'
import TransitionLink from '@/components/ui/TransitionLink'
import { clients } from '@/lib/clients'
import { CTA } from '@/lib/cta'
import { findReel, reelDelivery } from '@/lib/reels'
import { testimonials } from '@/lib/testimonials'
import { caseStudies } from '@/lib/work'

// Home page concept: the same Atrium story told as a soft, colorful bento — rounded cards,
// color blocks next to real client photos, tags, floating chips and round arrow buttons.
// A design study only; the live home page is app/page.tsx. Not indexed, not in the menu.
//
// One system, used everywhere on the page:
//   radius   PANEL 2rem (section-wide panels) · CARD 1.5rem (cards) · MEDIA 1rem (pictures inside cards)
//   type     H1 · H2 (every section) · T3 (every card title) · BODY · SMALL · LABEL (uppercase)
//   pieces   Tag (outlined pill label) · Chip (white floating pill) · Arrow (round button) · Head (section header)
//   color    fills only on engine cards, picture panels and the two feature panels; info cards are white
//   rhythm   every section: Head, then one grid; GAP between sections; 1rem between cards

export const metadata: Metadata = {
  title: 'Home concept — Atrium',
  robots: { index: false, follow: false },
}

const BENTO = 'https://cdn.atriumad.com/clients/ATRM/photos/home_bento'
const IMG = (name: string) => `/images/social/${name}.jpg`

const INK = '#042f34'
const LILAC = '#bcb1e3'
const PEACH = '#f8cfa2'
const ORANGE = '#ef6a2c'
const SAGE = '#cbdccb'
const PAPER = '#f5f2ea'

// Same edges as the menu bar and footer.
const WRAP = 'mx-auto max-w-[var(--container-max)] px-[var(--gutter)]'
const GAP = 'mt-20 sm:mt-28'
const PANEL = 'rounded-[2rem]'
const CARD = 'rounded-[1.5rem]'
const MEDIA = 'rounded-[1rem]'
const LIFT = 'group transition-transform duration-300 hover:-translate-y-1'
const H2 = 'm-0 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.035em]'
const T3 = 'm-0 text-[1.5rem] font-medium leading-[1.08] tracking-[-0.03em]'
const BODY = 'm-0 text-[0.95rem] leading-relaxed opacity-75'
const SMALL = 'text-[0.8rem] leading-snug'
const LABEL = 'text-[0.68rem] font-semibold tracking-[0.1em] uppercase'
const SERIF = 'font-serif font-normal italic tracking-[-0.02em]'

function reel(match: string) {
  const src = findReel(match)
  return src ? { src, poster: reelDelivery(src).poster } : null
}

function Tag({ children }: { children: ReactNode }) {
  return <span className={`inline-flex w-fit shrink-0 items-center self-start rounded-full border border-current px-3 py-1 ${LABEL}`}>{children}</span>
}

function Chip({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[#042f34] shadow-[0_8px_24px_rgba(4,47,52,0.14)] ${SMALL} ${className}`}>{children}</span>
}

function Arrow({ light = false }: { light?: boolean }) {
  return (
    <span aria-hidden="true" className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${light ? 'bg-white text-[#042f34]' : 'bg-[#042f34] text-white'}`}>
      <ArrowUpRight className="h-4 w-4" />
    </span>
  )
}

function Head({ tag, children, aside }: { tag: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
      <div>
        <Tag>{tag}</Tag>
        <h2 className={`${H2} mt-5 max-w-[17ch]`}>{children}</h2>
      </div>
      {aside && <div className="max-w-[24rem]">{aside}</div>}
    </div>
  )
}

/** A client post, tilted, with a tag chip. Used in both feature panels. */
function Post({ img, tag, className = '' }: { img: string; tag?: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <img src={IMG(img)} alt="" loading="lazy" className={`aspect-[4/5] w-full object-cover shadow-[0_18px_40px_rgba(4,47,52,0.2)] ${MEDIA}`} />
      {tag && <Chip className="absolute -bottom-3 left-3 font-medium">{tag}</Chip>}
    </div>
  )
}

const AUDIENCE = [
  { name: 'Restaurants', note: 'Full service and fast casual. Fill weeknights, not only weekends.', img: 'whole-table' },
  { name: 'Cafes and coffee', note: 'Morning rush, loyalty and a feed people save.', img: 'lunch-promo' },
  { name: 'Hotels', note: 'Rooms, the restaurant and the bar, told as one story.', img: 'private-room' },
  { name: 'Multi-location groups', note: 'One brand and one report across every door.', img: 'now-open' },
]

const QUESTIONS = [
  { q: 'How long until we are up and running?', a: 'The first 28 days: we learn your restaurant, set up tracking, lock the plan and do the first shoot. You see the full schedule before any work begins.' },
  { q: 'Do you work with a single location?', a: 'Yes. We work with strong single restaurants as well as groups with several locations.' },
  { q: 'Is ad spend included in the fee?', a: 'No. Ad spend is separate and goes straight to the platforms, so you always see what pays for the work and what pays for the ads. We recommend the budget and you approve it.' },
  { q: 'Who approves the content?', a: 'You do. You see the month’s calendar and the finished posts first. Nothing goes live without your OK.' },
  { q: 'How do I know it is working?', a: 'Your dashboard shows reach, calls, bookings and sales from email, and each month’s report explains what changed and why.' },
]

// Owners section: nine columns of photos hanging from the top edge at different depths.
// Owner portraits first, then client work; `drop` is how far each column hangs (rem).
const HANGING: { drop: number; imgs: string[] }[] = [
  { drop: 6, imgs: ['/testimonials/taco-naco.jpg', 'whole-table'] },
  { drop: 3, imgs: ['taha-lifestyle', '/testimonials/don-chuys.jpg'] },
  { drop: 7, imgs: ['chwf-photo'] },
  { drop: 4, imgs: ['/testimonials/old-shawnee.jpg'] },
  { drop: 6, imgs: ['pizza-photo'] },
  { drop: 4, imgs: ['/testimonials/chick-in-waffle.jpg'] },
  { drop: 7, imgs: ['chef-dishes'] },
  { drop: 3, imgs: ['taco-naco-2', 'private-room'] },
  { drop: 6, imgs: ['date-night', 'taco-naco'] },
]

const STEPS = [
  { day: 'Week 1', title: 'Plan', body: 'One call. What to sell this month and what worked last month.', dot: LILAC },
  { day: 'Week 2', title: 'Shoot', body: 'We walk into your kitchen with cameras and a shot list.', dot: PEACH },
  { day: 'Weeks 3–4', title: 'Publish', body: 'Posts, emails, Google and ads go out on schedule.', dot: SAGE },
  { day: 'Day 28', title: 'Report', body: 'What it brought in, in plain numbers. Then we go again.', dot: ORANGE },
]

export default function HomeConcept() {
  const heroReel = reel('chicken tikka')
  const attentionReel = reel('compilation ambience 2')
  const study = (slug: string) => caseStudies.find((c) => c.slug === slug)
  const work = [
    { s: study('taco-naco'), color: LILAC, chip: '+23K followers', img: 'taco-naco' },
    { s: study('chick-in-waffle'), color: PEACH, chip: '$74K+ from email', img: 'chwf-photo' },
    { s: study('taha'), color: SAGE, chip: '4+ sold-out events', img: 'taha-lifestyle' },
  ]
  const quotes = testimonials.filter((t) => t.photo).slice(0, 3)

  // Engine cards share one anatomy: tag + icon, title, one line, then chips or a picture, then the arrow row.
  const mediaEngines = [
    { id: 'attention', tag: 'Attention', color: ORANGE, onDark: true, icon: <Sparkles className="h-5 w-5" />, title: 'Reels and posts that make people hungry.', href: '/services/social-media', media: attentionReel ? <LazyVideo src={attentionReel.src} poster={attentionReel.poster} className="h-full w-full object-cover" decorative /> : <img src={IMG('chef-dishes')} alt="" className="h-full w-full object-cover" /> },
    { id: 'growth', tag: 'Growth', color: LILAC, onDark: false, icon: <Megaphone className="h-5 w-5" />, title: 'Ads that send people to book and order.', href: '/services', media: <img src={IMG('ad-graphic')} alt="" loading="lazy" className="h-full w-full object-cover" /> },
    { id: 'reputation', tag: 'Reputation', color: SAGE, onDark: false, icon: <Star className="h-5 w-5" />, title: 'More five-star reviews, every one answered.', href: '/services', media: <img src={IMG('review')} alt="" loading="lazy" className="h-full w-full object-cover" /> },
  ]

  return (
    <div style={{ background: PAPER, color: INK }} className="hc pb-6">
      <style>{`
        .hc h1, .hc h2, .hc h3 { color: inherit; }
        .hc details[open] .hc-plus { transform: rotate(45deg); background: #042f34; color: #fff; }
        .hc summary::-webkit-details-marker { display: none; }
        @keyframes hc-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
        .hc-float { animation: hc-float 7s ease-in-out infinite; }
        .hc-float.b { animation-delay: -3.5s; }
        @keyframes hc-slide { to { transform: translateX(-50%) } }
        .hc-logos { animation: hc-slide 40s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .hc-float, .hc-logos { animation: none } }
      `}</style>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className={`${WRAP} pt-[7.5rem] lg:pt-[9rem]`}>
        <div className="grid items-stretch gap-10 lg:grid-cols-[0.82fr_1fr]">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <Tag>Restaurant marketing · Kansas City</Tag>
              <h1 className="mt-6 mb-0 text-[clamp(3rem,6.2vw,5.4rem)] font-medium leading-[0.97] tracking-[-0.045em]">
                You handle the experience. <span className={SERIF}>We fill the tables.</span>
              </h1>
            </div>
            <div>
              <p className={`${BODY} max-w-[27rem] !text-[1.05rem]`}>Content, Google, ads, reviews and email, run as one monthly system by one team. Built only for restaurants, cafes and hotels.</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <PillCTA external href={CTA.primary.href}>{CTA.primary.label}</PillCTA>
                <div className="flex items-center">
                  {quotes.map((q, i) => (
                    <img key={q.company} src={q.photo} alt="" className={`h-10 w-10 rounded-full border-2 border-[#f5f2ea] object-cover object-top ${i ? '-ml-3' : ''}`} />
                  ))}
                  <span className={`-ml-3 grid h-10 w-10 place-items-center rounded-full border-2 border-[#f5f2ea] bg-lime font-semibold ${SMALL}`}>+15</span>
                  <span className={`ml-3 opacity-70 ${SMALL}`}>hospitality brands<br />trust Atrium</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-[1.15fr_1fr_0.8fr] sm:min-h-[32rem] sm:grid-rows-2 lg:min-h-[35rem]">
            <div className={`relative overflow-hidden max-sm:aspect-[4/5] ${CARD}`}>
              <img src={`${BENTO}/DSC06328.jpg`} alt="Three plated dishes on a marble table" className="absolute inset-0 h-full w-full object-cover" />
              <Chip className="hc-float absolute bottom-4 left-4 !pl-1.5"><span className="grid h-6 w-6 place-items-center rounded-full bg-lime"><Check className="h-3.5 w-3.5" /></span><b className="font-semibold">Shot on location</b></Chip>
            </div>
            <div className={`relative flex flex-col justify-between overflow-hidden p-6 max-sm:aspect-[4/5] ${CARD}`} style={{ background: SAGE }}>
              <h3 className={T3}>Found when they’re hungry</h3>
              <div>
                <Chip className="mb-3 !shadow-none"><Search className="h-3.5 w-3.5" />tacos near me</Chip>
                <p className={`m-0 opacity-80 ${SMALL}`}>46% of Google searches are local.</p>
              </div>
            </div>
            <div className={`relative overflow-hidden max-sm:aspect-[4/5] ${CARD}`}>
              {heroReel ? <LazyVideo src={heroReel.src} poster={heroReel.poster} className="absolute inset-0 h-full w-full object-cover" decorative /> : <img src={IMG('chef-dishes')} alt="" className="absolute inset-0 h-full w-full object-cover" />}
              <Chip className="absolute top-4 left-4 font-medium"><Play className="h-3 w-3 fill-current" />Reel</Chip>
            </div>
            <div className={`relative flex flex-col justify-between overflow-hidden p-6 max-sm:aspect-[4/5] ${CARD}`} style={{ background: LILAC }}>
              <h3 className={T3}>One team, not five vendors</h3>
              <p className={`m-0 opacity-80 ${SMALL}`}>Strategy, shoots, social, Google, email and reporting under one roof.</p>
            </div>
            <div className={`relative overflow-hidden max-sm:aspect-[4/5] ${CARD}`}>
              <img src={IMG('taco-naco')} alt="Taco Naco KC post" className="absolute inset-0 h-full w-full object-cover" />
              <Chip className="hc-float b absolute bottom-4 left-4"><b className="font-semibold">Taco Naco KC</b><span className="rounded-full bg-lime px-2 py-0.5 font-semibold">23K</span></Chip>
            </div>
            <div className={`relative flex flex-col justify-between overflow-hidden p-6 text-white max-sm:aspect-[4/5] ${CARD}`} style={{ background: ORANGE }}>
              <h3 className={`${T3} !text-[2.6rem]`}>$42</h3>
              <p className={`m-0 ${SMALL}`}>back for every $1 a restaurant spends on email.</p>
            </div>
          </div>
        </div>

        <div className={`mt-4 overflow-hidden bg-white py-7 ${PANEL}`}>
          <p className={`mt-0 mb-6 text-center opacity-60 ${SMALL}`}>Trusted by hospitality brands building demand</p>
          <div className="hc-logos flex w-max items-center gap-14 px-7">
            {[...clients, ...clients].flatMap((c, i) => typeof c === 'string' ? [] : (
              <img key={`${c.name}-${i}`} src={c.logo} alt={i < clients.length ? c.name : ''} className="h-8 w-auto max-w-[9rem] object-contain opacity-80 brightness-0" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature panel: what we sell for you ───────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <div className={`grid items-center gap-10 overflow-hidden p-6 sm:p-12 lg:grid-cols-[1fr_1fr] ${PANEL}`} style={{ background: `linear-gradient(120deg, ${LILAC} 0%, ${PEACH} 100%)` }}>
          <div>
            <Tag>What we sell for you</Tag>
            <h2 className={`${H2} mt-5 max-w-[14ch]`}>A reason to come in, <span className={SERIF}>every day of the week.</span></h2>
            <p className={`${BODY} mt-5 max-w-[26rem]`}>Each month starts with what you need to fill: slow Tuesdays, brunch, the private room, catering season.</p>
            <div className="mt-7"><PillCTA external href={CTA.primary.href}>{CTA.primary.label}</PillCTA></div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 pb-3 sm:grid-cols-4">
            <Post img="whole-table" tag="brunch" className="hc-float mt-10 -rotate-3" />
            <Post img="date-night" tag="date night" className="hc-float b rotate-2" />
            <Post img="catering" tag="catering" className="hc-float mt-10 -rotate-2" />
            <Post img="late-night" tag="late night" className="hc-float b rotate-3" />
          </div>
        </div>
      </section>

      {/* ── Six engines ───────────────────────────────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head tag="One system · six engines" aside={<p className={BODY}>Six jobs every restaurant has to get done. We run all of them together, so each one feeds the next.</p>}>
          Everything a restaurant needs <span className={SERIF}>to stay full.</span>
        </Head>

        <div className="grid gap-4 md:grid-cols-3">
          <TransitionLink href="/services" className={`${LIFT} flex min-h-[25rem] flex-col p-6 no-underline ${CARD}`} style={{ background: LILAC, color: INK }}>
            <div className="flex items-center justify-between"><Tag>Discoverability</Tag><Search className="h-5 w-5" /></div>
            <h3 className={`${T3} mt-6`}>Be the answer when someone nearby searches “where should we eat?”</h3>
            <ul className={`mt-5 mb-0 flex list-none flex-wrap gap-2 p-0 ${SMALL}`}>
              {['Google Business', 'Local SEO', 'Website'].map((x) => (<li key={x} className="rounded-full bg-white/55 px-3 py-1">{x}</li>))}
            </ul>
            <div className={`mt-auto flex items-center justify-between pt-6 ${LABEL}`}>Explore<Arrow /></div>
          </TransitionLink>
          <div className={`relative min-h-[18rem] overflow-hidden md:col-span-2 ${CARD}`} style={{ background: PEACH }}>
            <img src={`${BENTO}/hf_20260814_191805_04781e92-1d07-419d-907e-aec6490112c2_min.webp`} alt="A phone in a jacket pocket showing a restaurant story" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className={`hc-float absolute top-6 left-6 w-[15rem] bg-white p-3 shadow-[0_8px_24px_rgba(4,47,52,0.14)] ${MEDIA}`}>
              <div className={`flex items-center gap-2 rounded-full bg-[#f5f2ea] px-3 py-1.5 opacity-80 ${SMALL}`}><Search className="h-3.5 w-3.5" />best brunch near me</div>
              <div className="mt-3 flex items-start gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white" style={{ background: ORANGE }}><MapPin className="h-4 w-4" /></span>
                <div className={SMALL}>
                  <b className="font-semibold">Your restaurant</b>
                  <span className="mt-0.5 flex items-center gap-0.5 opacity-70">4.8 {[0, 1, 2, 3, 4].map((s) => (<Star key={s} className="h-2.5 w-2.5 fill-[#f5b301] text-[#f5b301]" />))} · 0.3 mi</span>
                  <span className="text-[#1a7f4b]">Open now</span>
                </div>
              </div>
            </div>
          </div>

          {mediaEngines.map((c) => (
            <TransitionLink key={c.id} href={c.href} className={`${LIFT} flex flex-col p-6 no-underline ${CARD}`} style={{ background: c.color, color: c.onDark ? '#fff' : INK }}>
              <div className="flex items-center justify-between"><Tag>{c.tag}</Tag>{c.icon}</div>
              <h3 className={`${T3} mt-6 min-h-[3.3rem]`}>{c.title}</h3>
              <div className={`relative mt-6 aspect-[4/3] overflow-hidden ${MEDIA}`}>{c.media}</div>
              <div className={`mt-auto flex items-center justify-between pt-6 ${LABEL}`}>Explore<Arrow light={c.onDark} /></div>
            </TransitionLink>
          ))}

          <div className={`relative min-h-[18rem] overflow-hidden md:col-span-2 ${CARD}`} style={{ background: SAGE }}>
            <img src={`${BENTO}/hf_20260813_164755_d9e5278d-7df6-4814-8113-08c1d2a474db.jpg`} alt="A guest reading a message on his phone at home" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className={`absolute top-4 right-4 origin-top-right font-semibold max-sm:scale-[0.7] sm:top-6 sm:right-6 ${SMALL}`}>
              <div className={`hc-float flex h-[5.25rem] w-[7.25rem] flex-col gap-1.5 p-3 text-white shadow-xl ${MEDIA}`} style={{ background: ORANGE }}><span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#ef6a2c]"><Check className="h-3.5 w-3.5" /></span>First visit</div>
              <div className={`relative z-10 -mt-5 ml-10 flex h-[5.25rem] w-[7.25rem] items-start bg-lime p-3 shadow-xl ${MEDIA}`}>Comes back</div>
              <div className={`hc-float b relative z-20 -mt-5 ml-20 flex h-[5.25rem] w-[7.25rem] items-end p-3 shadow-xl ${MEDIA}`} style={{ background: LILAC }}>A regular</div>
            </div>
          </div>
          <TransitionLink href="/services" className={`${LIFT} flex min-h-[25rem] flex-col bg-lime p-6 no-underline ${CARD}`} style={{ color: INK }}>
            <div className="flex items-center justify-between"><Tag>Retention</Tag><Heart className="h-5 w-5" /></div>
            <h3 className={`${T3} mt-6`}>Turn a first visit into a regular.</h3>
            <ul className={`mt-5 mb-0 flex list-none flex-wrap gap-2 p-0 ${SMALL}`}>
              {['Email', 'Text messages', 'Loyalty'].map((x) => (<li key={x} className="rounded-full bg-white/55 px-3 py-1">{x}</li>))}
            </ul>
            <div className={`mt-auto flex items-center justify-between pt-6 ${LABEL}`}>Explore<Arrow /></div>
          </TransitionLink>

          <TransitionLink href="/services" className={`${LIFT} grid gap-8 p-6 text-white no-underline md:col-span-3 md:grid-cols-[1fr_1.4fr] ${CARD}`} style={{ background: INK }}>
            <div className="flex flex-col">
              <div className="flex items-center justify-between"><Tag>Reporting</Tag><BarChart3 className="h-5 w-5 md:hidden" /></div>
              <h3 className={`${T3} mt-6`}>One dashboard. Revenue, not vanity.</h3>
              <div className={`mt-auto flex items-center justify-between pt-6 ${LABEL}`}>Explore<Arrow light /></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { n: '2.47M', l: 'Impressions', h: [35, 48, 44, 62, 70, 88], c: LILAC },
                { n: '43.2K', l: 'Google actions', h: [30, 36, 52, 50, 74, 82], c: PEACH },
                { n: '$74K+', l: 'Email sales', h: [22, 40, 38, 58, 66, 92], c: SAGE },
              ].map((m) => (
                <div key={m.l} className={`bg-white/[0.07] p-4 ${MEDIA}`}>
                  <div className="flex h-24 items-end gap-1">
                    {m.h.map((h, j) => (<span key={j} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: j === 5 ? '#d7f25c' : m.c, opacity: j === 5 ? 1 : 0.55 }} />))}
                  </div>
                  <div className="mt-4 text-[clamp(1.1rem,2vw,1.5rem)] font-medium tracking-[-0.03em]">{m.n}</div>
                  <div className={`opacity-60 ${SMALL}`}>{m.l}</div>
                </div>
              ))}
            </div>
          </TransitionLink>
        </div>
      </section>

      {/* ── Client results ────────────────────────────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head tag="Client results" aside={<TransitionLink href="/work" className={`group ml-auto flex w-fit items-center gap-4 rounded-full bg-white py-1.5 pr-1.5 pl-6 font-medium text-[#042f34] no-underline ${SMALL}`}>All case studies<Arrow /></TransitionLink>}>
          Real restaurants. <span className={SERIF}>Real numbers.</span>
        </Head>
        <div className="grid gap-4 md:grid-cols-3">
          {work.map(({ s, color, chip, img }) => s && (
            <TransitionLink key={s.slug} href={`/work/${s.slug}`} className={`${LIFT} flex flex-col bg-white p-6 text-[#042f34] no-underline ${CARD}`}>
              <div className={`relative grid aspect-[4/3] place-items-center overflow-hidden ${MEDIA}`} style={{ background: color }}>
                <img src={IMG(img)} alt="" loading="lazy" className={`aspect-[4/5] w-[52%] rotate-[4deg] object-cover shadow-[0_18px_40px_rgba(4,47,52,0.2)] transition-transform duration-300 group-hover:rotate-0 ${MEDIA}`} />
                <Chip className="absolute top-3 right-3 !bg-lime font-semibold">{chip}</Chip>
              </div>
              <h3 className={`${T3} mt-6`}>{s.client}</h3>
              <p className={`${BODY} mt-2`}>{s.heroHeadline ?? s.resultHeadline}</p>
              <div className={`mt-auto flex items-center justify-between pt-6 ${LABEL}`}>Read the story<Arrow /></div>
            </TransitionLink>
          ))}
        </div>
      </section>

      {/* ── Who it is for ─────────────────────────────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head tag="Who it is for" aside={<p className={BODY}>We only work in hospitality, so the plan starts from how your kind of business actually fills seats.</p>}>
          Built for <span className={SERIF}>your kind of place.</span>
        </Head>
        <ul className="m-0 list-none border-[#042f34]/15 border-t p-0">
          {AUDIENCE.map((a, i) => (
            <li key={a.name} className="group relative flex items-center gap-4 border-[#042f34]/15 border-b py-6 sm:gap-8">
              <span className={`w-8 opacity-50 ${LABEL}`}>0{i + 1}</span>
              <span className={`${H2} opacity-35 transition-opacity duration-300 group-hover:opacity-100`}>{a.name}</span>
              <span className={`ml-auto max-w-[17rem] text-right opacity-70 max-md:hidden ${SMALL}`}>{a.note}</span>
              <img src={IMG(a.img)} alt="" loading="lazy" className={`pointer-events-none absolute top-1/2 right-[24%] z-10 aspect-[4/5] w-36 -translate-y-1/2 rotate-6 scale-75 object-cover opacity-0 shadow-[0_18px_40px_rgba(4,47,52,0.2)] transition duration-300 group-hover:scale-100 group-hover:opacity-100 max-md:hidden ${MEDIA}`} />
            </li>
          ))}
        </ul>
      </section>

      {/* ── How a month works ─────────────────────────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head tag="How we work" aside={<p className={BODY}>Strategy, content and technology run on one 28-day cycle, so marketing stops being guesswork.</p>}>
          A monthly engine. <span className={SERIF}>Not random posts.</span>
        </Head>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          <div className={`flex min-h-[15rem] flex-col p-6 text-white md:col-span-2 lg:col-span-1 ${CARD}`} style={{ background: INK }}>
            <Tag>The cycle</Tag>
            <div className="pt-12">
              <div className="text-[4.5rem] font-medium leading-none tracking-[-0.05em] text-lime">28</div>
              <p className={`m-0 mt-2 opacity-70 ${SMALL}`}>days from plan to report, every month.</p>
            </div>
          </div>
          {STEPS.map((s, i) => (
            <div key={s.title} className={`flex min-h-[15rem] flex-col bg-white p-6 ${CARD}`}>
              <div className="flex items-center justify-between"><Tag>{s.day}</Tag><span className="grid h-8 w-8 place-items-center rounded-full font-semibold" style={{ background: s.dot, color: i === 3 ? '#fff' : INK }}><span className={SMALL}>{i + 1}</span></span></div>
              <div className="pt-12">
                <h3 className={T3}>{s.title}</h3>
                <p className={`${BODY} mt-2`}>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Owners: photos hanging from the top, headline under them ───── */}
      <section className={`${WRAP} ${GAP}`}>
        <div className={`relative overflow-hidden bg-white px-4 pb-12 text-center sm:px-10 sm:pb-16 ${PANEL}`}>
          <div className="mx-auto grid max-w-[68rem] grid-cols-5 items-start gap-3 sm:gap-4 md:grid-cols-9">
            {HANGING.map((col, c) => (
              <div key={c} className={`flex flex-col gap-3 sm:gap-4 ${c > 4 ? 'max-md:hidden' : ''}`}>
                <span aria-hidden="true" className="block rounded-b-[1rem] bg-gradient-to-b from-transparent to-[#042f34]/[0.06]" style={{ height: `${col.drop}rem` }} />
                {col.imgs.map((src) => (
                  <img key={src} src={src.startsWith('/') ? src : IMG(src)} alt="" loading="lazy" className={`aspect-[4/5] w-full object-cover object-top transition-transform duration-300 hover:-translate-y-1 hover:rotate-2 hover:shadow-[0_18px_40px_rgba(4,47,52,0.2)] ${MEDIA}`} />
                ))}
              </div>
            ))}
          </div>
          <div className="mx-auto mt-10 flex max-w-[40rem] flex-col items-center sm:-mt-6">
            <span className="flex"><Tag>In their words</Tag></span>
            <h2 className={`${H2} mt-5`}>Trusted by owners <span className="block opacity-40">who want more than views.</span></h2>
            <p className={`${BODY} mt-5 max-w-[26rem]`}>Owners, chefs and operators across Kansas City, in their words and not ours.</p>
            <div className="mt-7"><PillCTA href="/work">Read their stories</PillCTA></div>
          </div>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {quotes.map((q, i) => (
            <figure key={q.company} className={`m-0 flex flex-col bg-white p-6 ${CARD}`}>
              <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full font-serif text-2xl leading-none" style={{ background: [LILAC, PEACH, SAGE][i] }}><span className="translate-y-1">“</span></span>
              <blockquote className={`${BODY} mt-6 !opacity-100`}>{q.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-6">
                <img src={q.photo} alt="" loading="lazy" className="h-11 w-11 rounded-full object-cover" style={{ objectPosition: q.focal ?? 'center top' }} />
                <span className={SMALL}><b className="block font-semibold">{q.author}</b><span className="opacity-65">{q.company}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── Questions ─────────────────────────────────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <Head tag="Before we start" aside={<p className={BODY}>Clear scope, clear ownership, clear measurement. If the answer depends on your restaurant, we say so before the proposal.</p>}>
          Questions owners <span className={SERIF}>ask first.</span>
        </Head>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-4 md:col-span-2">
            {QUESTIONS.map((f, i) => (
              <details key={f.q} open={i === 0} className={`bg-white p-6 ${CARD}`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <h3 className={`${T3} !text-[1.2rem]`}>{f.q}</h3>
                  <span aria-hidden="true" className="hc-plus grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f5f2ea] text-xl leading-none transition duration-300">+</span>
                </summary>
                <p className={`${BODY} mt-3 max-w-[40rem]`}>{f.a}</p>
              </details>
            ))}
          </div>
          <a href={CTA.primary.href} target="_blank" rel="noreferrer" className={`${LIFT} flex min-h-[20rem] flex-col p-6 no-underline ${CARD}`} style={{ background: LILAC, color: INK }}>
            <Tag>Something else?</Tag>
            <h3 className={`${T3} mt-6`}>Ask us on a call. Thirty minutes, straight answers.</h3>
            <div className="mt-6 flex items-center">
              {quotes.map((q, i) => (<img key={q.company} src={q.photo} alt="" loading="lazy" className={`h-10 w-10 rounded-full border-2 border-[#bcb1e3] object-cover object-top ${i ? '-ml-3' : ''}`} />))}
            </div>
            <div className={`mt-auto flex items-center justify-between pt-6 ${LABEL}`}>{CTA.primary.label}<Arrow /></div>
          </a>
        </div>
      </section>

      {/* ── Feature panel: closing ────────────────────────────────────── */}
      <section className={`${WRAP} ${GAP}`}>
        <div className={`grid items-center gap-10 overflow-hidden p-6 sm:p-12 lg:grid-cols-[1fr_1fr] bg-lime ${PANEL}`}>
          <div>
            <Tag>Join 15+ hospitality brands</Tag>
            <h2 className={`${H2} mt-5 max-w-[14ch]`}>Ready for a full house <span className={SERIF}>on a Tuesday?</span></h2>
            <p className={`${BODY} mt-5 max-w-[26rem]`}>A 30-minute call. We look at your restaurant, show you the system and tell you honestly if we’re a fit.</p>
            <div className="mt-7"><PillCTA external href={CTA.primary.href}>{CTA.primary.label}</PillCTA></div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 pb-3 sm:grid-cols-4">
            <Post img="happy-hour" className="hc-float mt-10 -rotate-3" />
            <Post img="pizza-photo" className="hc-float b rotate-2" />
            <Post img="valentines" className="hc-float mt-10 -rotate-2" />
            <Post img="wing-day" className="hc-float b rotate-3" />
          </div>
        </div>
      </section>
    </div>
  )
}
