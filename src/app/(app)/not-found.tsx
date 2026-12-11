import Link from 'next/link'
export default function NotFound() {
  return (
    <section className="wrap empty-state">
      <span className="eyebrow red">Page not found</span>
      <h1>This page isn’t on the menu.</h1>
      <p>Let’s find you something delicious.</p>
      <Link href="/" className="btn">
        Back to the cookbook →
      </Link>
    </section>
  )
}
