import Link from 'next/link'
export const metadata = { title: 'Download help' }
export default function HelpPage() {
  return (
    <article className="policy download-help-page">
      <Link className="back-link" href="/#shop">
        ← Back to the cookbooks
      </Link>
      <h1>
        Your books,
        <br />
        within reach.
      </h1>
      <p>After payment, open your cookbook from your Gumroad receipt.</p>
      <div className="help-steps">
        {[
          [
            'Download your PDF',
            'Open the receipt Gumroad emailed you, select View content, and download your cookbook.',
          ],
          [
            'Save it on your phone',
            'On iPhone, tap Share, then Save to Files or Books. On Android, use the download button in your browser.',
          ],
          [
            'Keep your access link',
            'Keep the receipt so you can reopen your cookbook on another device.',
          ],
        ].map(([title, body], i) => (
          <section key={title}>
            <span>0{i + 1}</span>
            <div>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          </section>
        ))}
      </div>
      <details className="receipt-help">
        <summary>I closed my order page</summary>
        <p>
          Open your Gumroad receipt and select View content. If you cannot find it, check your spam
          folder and the email address you used at checkout.
        </p>
      </details>
      <details className="receipt-help">
        <summary>Payment or refund questions</summary>
        <p>Reply to your Gumroad receipt and include the order reference.</p>
      </details>
    </article>
  )
}
