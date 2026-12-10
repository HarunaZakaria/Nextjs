import Link from 'next/link'

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main className="wrap sec page">
      <h1>Page not found</h1>
      <Link href="/" className="btn">
        Back to home
      </Link>
    </main>
  )
}
