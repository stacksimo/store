const faq = [
  ['Is this a physical book or a download?', 'Each cookbook is a digital PDF.'],
  [
    'How do I get my cookbook after buying?',
    'After checkout, open your Gumroad receipt and select View content to download your files.',
  ],
  [
    'Can I use it on my phone or print it?',
    'Yes. Save the PDF on your phone, tablet, or computer, or print the pages you need.',
  ],
  ['Can I see the recipes before I buy?', 'Open a cookbook page to see what is inside.'],
  [
    'Are the cookbooks suitable for beginners?',
    'Illustrated ingredients and steps make the recipes easy to follow.',
  ],
  [
    'What do I get in a bundle?',
    'Each bundle includes the individual cookbooks shown on its detail page.',
  ],
  [
    'What about dietary needs and nutrition?',
    'Check the recipe ingredients against your needs before cooking.',
  ],
  [
    'What if I need help with my order?',
    'Reply to your Gumroad receipt with your order reference for help with payment or refunds.',
  ],
]

export function Faq({ bundles = false }: { bundles?: boolean }) {
  return (
    <section id="faq" className="wrap section faq-layout">
      <div>
        <h2>Good to know.</h2>
      </div>
      <div className="faq-list">
        {faq
          .filter(([q]) => bundles || !q.includes('bundle'))
          .map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
      </div>
    </section>
  )
}
