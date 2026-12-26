import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap missing">
      <h1>Page not found</h1>
      <p className="lead">This page is missing or has moved.</p>
      <Link className="btn" href="/">Go to the homepage</Link>
    </main>
  )
}
