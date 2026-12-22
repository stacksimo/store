import Link from 'next/link'

export const metadata = { title: 'About the cookbooks' }

export default function PreviewDetails() {
  return (
    <article className="policy">
      <span className="eyebrow red">Good to know</span>
      <h1>About the cookbooks.</h1>
      <p>
        Savorlette makes illustrated cookbooks for home cooks. Each recipe shows the ingredients
        and cooking steps in pictures. Check the serving size and recipe list on each book page.
      </p>
      <h2>What you receive</h2>
      <p>
        Illustrated digital PDFs you can keep. Open them on a phone, tablet, or computer, or print
        the pages you use most.
      </p>
      <h2>Look inside</h2>
      <p>See the cover and sample pages before choosing a cookbook.</p>
      <h2>Payment and delivery</h2>
      <p>
        Prices are in US dollars. Each book is a one-time purchase. Gumroad handles payment
        and emails your receipt with access to the files.
      </p>
      <p><Link href="/help">Download, payment and refund help</Link></p>
      <Link className="text-link" href="/#shop">
        Explore the cookbooks
      </Link>
    </article>
  )
}
