import '../src/index.css'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Harunzy',
      email: 'zakariaharuna@gmail.com',
      jobTitle: 'Digital Marketing Strategist',
      url: 'https://www.alexmorgan.com',
      sameAs: ['https://linkedin.com/in/yourname', 'https://x.com/yourname'],
    },
    {
      '@type': 'ProfessionalService',
      name: 'Harunzy Digital Marketing',
      url: 'https://www.alexmorgan.com',
      serviceType: ['SEO', 'PPC', 'Social Media Marketing', 'Email Marketing'],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: '32',
      },
    },
  ],
}

export const metadata = {
  metadataBase: new URL('https://www.alexmorgan.com'),
  title: {
    default: 'Harunzy | Digital Marketing Strategist (SEO, PPC, Email)',
    template: '%s | Harunzy',
  },
  description:
    'Harunzy is a digital marketing strategist who grows revenue with SEO, paid ads, social and email. See case studies and book a free strategy call.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Harunzy | Digital Marketing Strategist',
    description: 'SEO, paid ads, social and email that pay for themselves.',
    images: ['https://www.alexmorgan.com/og.jpg'],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport = { themeColor: '#2B3BFF' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=DM+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  )
}
