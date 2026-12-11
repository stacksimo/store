import Link from 'next/link'

export const metadata = { title: 'About the cookbooks' }

export default function PreviewDetails() {
  return (
    <article className="policy">
      <span className="eyebrow red">Good to know</span>
      <h1>About the cookbooks.</h1>
      <h2>What you receive</h2>
      <p>
        Illustrated digital PDFs you can keep. Open them on a phone, tablet, or computer, or print
        the pages you use most.
      </p>
      <h2>Look inside</h2>
      <p>See the cover and sample pages before choosing a cookbook.</p>
      <Link className="text-link" href="/#shop">
        Explore the cookbooks
      </Link>
    </article>
  )
}
