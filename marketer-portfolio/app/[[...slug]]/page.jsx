import { notFound } from 'next/navigation'
import App from '../../src/App'

const caseStudies = {
  'lumen-skincare': {
    client: 'Lumen Skincare',
    result: '+312%',
    label: 'organic revenue in 9 months',
    text: 'Rebuilt site architecture, rewrote 80 product pages and earned 140 editorial links.',
  },
  fleetpro: {
    client: 'FleetPro (B2B SaaS)',
    result: '-41%',
    label: 'cost per demo booked',
    text: 'Restructured Google Ads by intent and tested 30 landing page variants.',
  },
  'brew-and-co': {
    client: 'Brew & Co.',
    result: '1.2M',
    label: 'organic reach in one launch',
    text: 'Short-form video series and creator seeding with zero ad budget.',
  },
  'northwind-apparel': {
    client: 'Northwind Apparel',
    result: '+27%',
    label: 'revenue from email',
    text: 'Segmented 200k subscribers and built 6 lifecycle automations.',
  },
}

const routeMetadata = {
  '': {
    title: 'Digital Marketing Strategist for SEO, Paid Ads and Email',
    description:
      'Digital marketer with 120+ campaigns and $48M in ad spend managed. Grow organic traffic, lower acquisition cost and increase revenue.',
  },
  about: {
    title: 'About',
    description:
      'Seven years of SEO, paid media and lifecycle marketing for e-commerce and SaaS brands.',
  },
  services: {
    title: 'Services',
    description:
      'SEO, paid ads, social media, email automation, content marketing and conversion optimisation.',
  },
  work: {
    title: 'Case Studies',
    description:
      'Real marketing results: +312% organic revenue, -41% cost per demo and 1.2M organic reach.',
  },
  contact: {
    title: 'Contact',
    description: 'Book a free 30-minute marketing strategy call.',
  },
}

export async function generateMetadata({ params }) {
  const { slug = [] } = await params
  const path = slug.join('/')
  let page = routeMetadata[path]

  if (slug.length === 2 && slug[0] === 'work') {
    const study = caseStudies[slug[1]]
    if (study) {
      page = {
        title: `${study.client} Case Study`,
        description: `${study.result} ${study.label}. ${study.text}`,
      }
    }
  }

  if (!page) {
    return { title: 'Page not found', robots: { index: false, follow: false } }
  }

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${path}` },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `https://www.alexmorgan.com/${path}`,
      type: 'website',
      images: ['https://www.alexmorgan.com/og.jpg'],
    },
  }
}

export default async function Page({ params }) {
  const { slug = [] } = await params
  const path = slug.join('/')
  const validRoute =
    Object.hasOwn(routeMetadata, path) ||
    (slug.length === 2 && slug[0] === 'work' && Object.hasOwn(caseStudies, slug[1]))

  if (!validRoute) notFound()

  return <App />
}
