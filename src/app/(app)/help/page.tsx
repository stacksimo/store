import Link from 'next/link'

export const metadata = { title: 'Download help' }

export default function HelpPage() {
  return (
    <article className="cookbook-wrap cookbook-section cookbook-prose">
      <h1>Download help.</h1>
      <p>
        If you have an order, use the information in your receipt to look it up. To keep a PDF on
        your device, open the file and choose Download or Save to Files.
      </p>
      <Link className="cookbook-text-link" href="/find-order">
        Find your order
      </Link>
    </article>
  )
}
