import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { pageMeta } from '@/storefront/metadata'
import { generateMeta } from '@/utilities/generateMeta'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import { homeStaticData } from '@/endpoints/seed/home-static'
import React from 'react'

import type { Page } from '@/payload-types'
import { notFound } from 'next/navigation'

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Page({ params }: Args) {
  const { slug = 'home' } = await params

  const { isEnabled: draftModeEnabled } = await draftMode()
  let page = await queryPageBySlug({
    slug,
  })

  // Remove this code once your website is seeded
  if (!page && slug === 'home') {
    page = homeStaticData() as Page
  }

  if (!page && slug === 'privacy' && !draftModeEnabled) {
    return (
      <article className="policy">
        <span className="eyebrow red">Good to know</span>
        <h1>Your privacy.</h1>
        <h2>Your bag</h2>
        <p>
          Your browser stores the cookbook selections in your bag. Removing a cookbook updates that
          selection on this device.
        </p>
        <h2>Orders and downloads</h2>
        <p>
          Gumroad handles checkout, purchase receipts, and delivery of the digital cookbook. Open
          your Gumroad receipt to access your purchase.
        </p>
      </article>
    )
  }

  if (!page) {
    return notFound()
  }

  const { hero, layout } = page

  return (
    <article className="pt-16 pb-24">
      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params

  const page = await queryPageBySlug({
    slug,
  })

  if (!page && slug === 'privacy') {
    return pageMeta('/privacy', 'Privacy | Savorlette', 'How Savorlette stores your bag and how Gumroad handles checkout and delivery.')
  }
  return generateMeta({ doc: page })
}

const queryPageBySlug = async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        ...(draft ? [] : [{ _status: { equals: 'published' } }]),
      ],
    },
  })

  return result.docs?.[0] || null
}
