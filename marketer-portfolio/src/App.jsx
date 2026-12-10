import { useEffect, useRef, useState } from 'react'
import { Routes, Route, NavLink, Link, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring, useInView, animate } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

/* ✏️ EDIT YOUR CONTENT HERE */
const site = { name: 'Harunzy', role: 'Digital Marketing Strategist', url: 'https://www.alexmorgan.com', email: 'zakariaharuna@gmail.com', form: 'https://formspree.io/f/YOUR_ID' }
const nav = [['/about', 'About'], ['/services', 'Services'], ['/work', 'Case studies']]
const stats = [[250, '%', 'average organic traffic growth'], [48, 'M', 'in ad spend managed ($)'], [120, '+', 'campaigns launched'], [9, 'x', 'best return on ad spend']]
const services = [
  ['SEO', 'Technical audits, content strategy and link building that compound month after month.'],
  ['Paid ads', 'Google, Meta, LinkedIn and TikTok campaigns managed to a profit target, not a click target.'],
  ['Social media', 'Platform-native content and community work that turns followers into buyers.'],
  ['Email and automation', 'Welcome, cart and win-back flows that lift repeat purchases.'],
  ['Content marketing', 'Search-led articles, landing pages and lead magnets that rank and convert.'],
  ['Analytics and CRO', 'GA4 setup, dashboards and A/B tests that find the leaks in your funnel.'],
]
const cases = [
  { slug: 'lumen-skincare', client: 'Lumen Skincare', cat: 'SEO', result: '+312%', label: 'organic revenue in 9 months', text: 'Rebuilt site architecture, rewrote 80 product pages and earned 140 editorial links.', challenge: 'Lumen had strong products but weak category structure, thin product copy and no content system capable of earning trust in a competitive category.', approach: 'I mapped search demand to the buying journey, rebuilt information architecture, rewrote priority pages and launched a focused editorial plan supported by digital PR.', outcomes: [['+312%', 'organic revenue'], ['+186%', 'non-brand traffic'], ['140', 'editorial links']] },
  { slug: 'fleetpro', client: 'FleetPro (B2B SaaS)', cat: 'Paid ads', result: '-41%', label: 'cost per demo booked', text: 'Restructured Google Ads by intent and tested 30 landing page variants.', challenge: 'FleetPro was paying for broad traffic while demo volume was inconsistent and sales teams had little visibility into lead quality.', approach: 'I rebuilt campaigns around decision-stage intent, added CRM-qualified conversion events and ran 30 landing-page tests against the strongest objections.', outcomes: [['-41%', 'cost per demo'], ['+68%', 'demo volume'], ['2.4x', 'return on ad spend']] },
  { slug: 'brew-and-co', client: 'Brew & Co.', cat: 'Social', result: '1.2M', label: 'organic reach in one launch', text: 'Short-form video series and creator seeding with zero ad budget.', challenge: 'A new ready-to-drink range needed awareness quickly, but the launch budget could not sustain always-on paid distribution.', approach: 'I built a repeatable short-form format, recruited a small cohort of aligned creators and designed a publishing calendar around real tasting moments.', outcomes: [['1.2M', 'organic reach'], ['+34%', 'search demand'], ['6.8K', 'launch-week followers']] },
  { slug: 'northwind-apparel', client: 'Northwind Apparel', cat: 'Email', result: '+27%', label: 'revenue from email', text: 'Segmented 200k subscribers and built 6 lifecycle automations.', challenge: 'Northwind sent the same promotions to every subscriber, leaving retention revenue untapped and creating avoidable unsubscribe churn.', approach: 'I segmented customers by category, lifecycle stage and engagement, then rebuilt welcome, replenishment and win-back journeys around purchase behaviour.', outcomes: [['+27%', 'email revenue'], ['+19%', 'repeat purchase'], ['-22%', 'unsubscribe rate']] },
]
const quotes = [['Harunzy doubled our qualified leads in one quarter.', 'Sarah K., CMO, FleetPro'], ['The clearest reporting we have ever had from a marketer.', 'David O., Founder, Lumen'], ['Rare mix of strategy and hands-on execution.', 'Priya N., Head of Growth, Brew & Co.']]
const skills = [['SEO', 95], ['Google and Meta Ads', 92], ['Email automation', 88], ['Analytics and CRO', 90], ['Content strategy', 86]]
const timeline = [['2022 to now', 'Independent strategist', 'Growth retainers for e-commerce and SaaS brands.'], ['2019 to 2022', 'Senior marketer, Pixel & Pine Agency', 'Led a team of 6 across SEO and paid media.'], ['2017 to 2019', 'SEO specialist, ShopBridge', 'Grew organic traffic from 20k to 310k visits a month.']]
const tools = ['Google Analytics 4', 'Search Console', 'Semrush', 'Ahrefs', 'Google Ads', 'Meta Ads', 'Klaviyo', 'HubSpot', 'Looker Studio', 'Hotjar']

const SEO = ({ title, desc, path = '' }) => (
  <Helmet>
    <title>{title} | {site.name}</title>
    <meta name="description" content={desc} />
    <link rel="canonical" href={site.url + path} />
    <meta property="og:title" content={title} /><meta property="og:description" content={desc} /><meta property="og:url" content={site.url + path} />
  </Helmet>
)

function Counter({ to, suffix }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: v => { ref.current.textContent = Math.round(v) + suffix } })
    return () => c.stop()
  }, [inView, to, suffix])
  return <span ref={ref}>0{suffix}</span>
}

/* The memorable moment: the hero is a search result with the portfolio at #1 */
function Serp() {
  const q = 'digital marketer who grows revenue'; const [n, setN] = useState(0)
  useEffect(() => { if (n >= q.length) return; const t = setTimeout(() => setN(n + 1), 60 + Math.random() * 70); return () => clearTimeout(t) }, [n])
  const done = n >= q.length
  return (
    <div className="serp" aria-hidden="true">
      <div className="sbar">{q.slice(0, n)}<b className="caret" /></div>
      <p className="smeta">{done ? 'About 1 result (0.42 seconds)' : '\u00a0'}</p>
      <motion.div className="sres" initial={false} animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }} transition={{ duration: .5 }}>
        <small>{site.url.replace('https://', '')} › home</small>
        <h3>{site.name}: {site.role}</h3>
        <p>★★★★★ 5.0 · 120+ campaigns · 250% average organic growth. SEO, paid ads and email that pay for themselves.</p>
        <div className="slinks">{nav.map(([to, l]) => <Link key={to} to={to} tabIndex={-1}>{l}</Link>)}</div>
      </motion.div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false); const { pathname } = useLocation()
  const { scrollYProgress } = useScroll(); const w = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  useEffect(() => setOpen(false), [pathname])
  return (
    <header className="header">
      <motion.div className="progress" style={{ scaleX: w }} />
      <div className="wrap bar">
        <Link to="/" className="logo">{site.name}</Link>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
        <nav className={open ? 'open' : ''} aria-label="Main">
          {nav.map(([to, l]) => <NavLink key={to} to={to}>{l}</NavLink>)}
          <Link to="/contact" className="btn sm">Book a call</Link>
        </nav>
      </div>
    </header>
  )
}

const Home = () => (
  <>
    <SEO title="Digital Marketing Strategist for SEO, Paid Ads and Email" desc="Digital marketer with 120+ campaigns and $48M in ad spend managed. Grow organic traffic, lower acquisition cost and increase revenue." />
    <section className="wrap hero">
      <div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>I help brands get found, clicked and remembered.</motion.h1>
        <p className="lead">Digital marketing strategy and hands-on execution across search, paid media, social and email, measured in revenue.</p>
        <div className="row"><Link to="/contact" className="btn">Get a free strategy call</Link><Link to="/work" className="btn ghost">See the results</Link></div>
      </div>
      <Serp />
    </section>
    <div className="marquee" aria-label="Tools I use"><div>{[...tools, ...tools].map((t, i) => <span key={i}>{t}</span>)}</div></div>
    <section className="wrap stats">{stats.map(([n, s, l]) => <div key={l}><strong><Counter to={n} suffix={s} /></strong><span>{l}</span></div>)}</section>
    <section className="wrap sec">
      <h2>What I do</h2>
      <ul className="rows">{services.slice(0, 4).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      <Link to="/services" className="link">All services</Link>
    </section>
    <section className="wrap sec">
      <h2>Kind words</h2>
      <div className="quotes">{quotes.map(([q, a]) => <blockquote key={a}><p>“{q}”</p><cite>{a}</cite></blockquote>)}</div>
    </section>
    <section className="wrap cta"><h2>Ready to be result number one?</h2><Link to="/contact" className="btn">Start a project</Link></section>
  </>
)

const About = () => (
  <section className="wrap sec page">
    <SEO title="About" desc="Seven years of SEO, paid media and lifecycle marketing for e-commerce and SaaS brands." path="/about" />
    <h1>Marketing that answers to the numbers.</h1>
    <p className="lead">I'm {site.name}, a digital marketer with seven years of experience. I work with founders and in-house teams who want a clear plan, honest reporting and growth they can trace to revenue.</p>
    <div className="two">
      <div><h2>Skills</h2>{skills.map(([s, p]) => (
        <div className="skill" key={s}><span>{s}</span><div className="track"><motion.i initial={{ width: 0 }} whileInView={{ width: p + '%' }} viewport={{ once: true }} transition={{ duration: 1 }} /></div></div>))}</div>
      <div><h2>Experience</h2><ol className="tl">{timeline.map(([y, r, d]) => <li key={y}><small>{y}</small><h3>{r}</h3><p>{d}</p></li>)}</ol></div>
    </div>
  </section>
)

const Services = () => (
  <section className="wrap sec page">
    <SEO title="Services" desc="SEO, paid ads, social media, email automation, content marketing and conversion optimisation." path="/services" />
    <h1>Services</h1>
    <ul className="rows">{services.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
    <h2>How we work</h2>
    <ol className="steps">{[['Audit', 'Find what is working and what is leaking.'], ['Plan', 'Pick the three moves that matter most.'], ['Launch', 'Build, publish and run the campaigns.'], ['Improve', 'Review weekly and double down on winners.']].map(([t, d], i) => <li key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol>
  </section>
)

function Work() {
  const [f, setF] = useState('All'); const cats = ['All', ...new Set(cases.map(c => c.cat))]
  return (
    <section className="wrap sec page">
      <SEO title="Case Studies" desc="Real marketing results: +312% organic revenue, -41% cost per demo and 1.2M organic reach." path="/work" />
      <h1>Case studies</h1>
      <div className="chips" role="group" aria-label="Filter by channel">{cats.map(c => <button key={c} className={c === f ? 'on' : ''} aria-pressed={c === f} onClick={() => setF(c)}>{c}</button>)}</div>
      <motion.div layout className="cases">
        <AnimatePresence mode="popLayout">
          {cases.filter(c => f === 'All' || c.cat === f).map(c => (
            <motion.article layout key={c.client} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }}>
              <Link className="case-link" to={`/work/${c.slug}`} aria-label={`Read the ${c.client} case study`}>
                <strong>{c.result}</strong><span>{c.label}</span><h3>{c.client}</h3><p>{c.text}</p><b>Read case study →</b>
              </Link>
            </motion.article>))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function CaseStudy() {
  const { slug } = useParams()
  const c = cases.find(item => item.slug === slug)
  if (!c) return <NotFound />
  return (
    <section className="wrap sec page case-study">
      <SEO title={`${c.client} Case Study`} desc={`${c.result} ${c.label}. ${c.text}`} path={`/work/${c.slug}`} />
      <Link className="back-link" to="/work">← All case studies</Link>
      <p className="eyebrow">{c.cat} · Selected work</p>
      <h1>{c.client}</h1>
      <p className="lead">{c.text}</p>
      <div className="case-hero"><strong>{c.result}</strong><span>{c.label}</span></div>
      <div className="two case-copy">
        <div><h2>The challenge</h2><p>{c.challenge}</p></div>
        <div><h2>The approach</h2><p>{c.approach}</p></div>
      </div>
      <h2>Outcomes</h2>
      <div className="outcomes">{c.outcomes.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      <div className="cta case-cta"><h2>Want results like these?</h2><Link to="/contact" className="btn">Start a project</Link></div>
    </section>
  )
}

function Contact() {
  const [s, setS] = useState('idle')
  const send = async e => {
    e.preventDefault(); setS('sending')
    const form = e.currentTarget
    const data = new FormData(form)
    if (site.form.includes('YOUR_ID')) {
      const subject = encodeURIComponent(`Marketing enquiry: ${data.get('channel')}`)
      const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nChannel: ${data.get('channel')}\n\n${data.get('message')}`)
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
      setS('sent')
      return
    }
    try { const r = await fetch(site.form, { method: 'POST', headers: { Accept: 'application/json' }, body: data }); setS(r.ok ? 'sent' : 'error'); if (r.ok) form.reset() } catch { setS('error') }
  }
  return (
    <section className="wrap sec page">
      <SEO title="Contact" desc="Book a free 30-minute marketing strategy call." path="/contact" />
      <h1>Let's talk growth.</h1>
      <p className="lead">Tell me about your goals. I reply within one working day, or email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      <form onSubmit={send}>
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Channel
          <select name="channel" required defaultValue="">
            <option value="" disabled>Choose a service</option>
            {services.map(([name]) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <label>What do you want to achieve?<textarea name="message" rows="5" required /></label>
        <button className="btn" disabled={s === 'sending'}>{s === 'sending' ? 'Sending…' : 'Send message'}</button>
        <p role="status">{s === 'sent' && 'Message sent. I will reply within one working day.'}{s === 'error' && `Message not sent. Check your connection or email ${site.email}.`}</p>
      </form>
    </section>
  )
}

const NotFound = () => <section className="wrap sec page"><Helmet><meta name="robots" content="noindex" /><title>Page not found</title></Helmet><h1>Page not found</h1><Link to="/" className="btn">Back to home</Link></section>

export default function App() {
  const loc = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [loc.pathname])
  return (
    <>
      <Header />
      <main>
        <Routes location={loc}>
          <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/services" element={<Services />} />
          <Route path="/work" element={<Work />} /><Route path="/work/:slug" element={<CaseStudy />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="wrap foot"><span>© {new Date().getFullYear()} {site.name}</span><a href={`mailto:${site.email}`}>{site.email}</a></footer>
    </>
  )
}
