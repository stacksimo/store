import fs from 'node:fs'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import type { CloudflareContext } from '@opennextjs/cloudflare'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { r2Storage } from '@payloadcms/storage-r2'
import type { GetPlatformProxyOptions } from 'wrangler'

import {
  BoldFeature,
  EXPERIMENTAL_TableFeature,
  IndentFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  UnderlineFeature,
  UnorderedListFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

import { Categories } from '@/collections/Categories'
import { Media } from '@/collections/Media'
import { Pages } from '@/collections/Pages'
import { Users } from '@/collections/Users'
import { Footer } from '@/globals/Footer'
import { Header } from '@/globals/Header'
import { plugins } from './plugins'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const isNodeCLI = process.argv.some((arg) => {
  try {
    const resolved = fs.realpathSync(arg)
    return resolved.endsWith(path.join('payload', 'bin.js')) ||
      resolved.endsWith(path.join('next', 'dist', 'bin', 'next'))
  } catch {
    return false
  }
})
const isProduction = process.env.NODE_ENV === 'production'

const cloudflareLogger = {
  options: { level: process.env.PAYLOAD_LOG_LEVEL || 'info' },
  destination: { write: (message: string) => console.log(message.trimEnd()) },
}

const cloudflare =
  isNodeCLI || !isProduction || process.env.PAYLOAD_BUILD_LOCAL_D1 === 'true'
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true })

export default buildConfig({
  admin: {
    importMap: { baseDir: dirname },
    components: {
      // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below and the import `BeforeLogin` statement on line 15.
      beforeLogin: ['@/components/BeforeLogin#BeforeLogin'],
      // The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below and the import `BeforeDashboard` statement on line 15.
      beforeDashboard: isProduction ? [] : ['@/components/BeforeDashboard#BeforeDashboard'],
    },
    user: Users.slug,
  },
  auth: {
    passwordHashIterations: 100_000,
  },
  collections: [Users, Pages, Categories, Media],
  db: sqliteD1Adapter({ binding: cloudflare.env.D1, push: false }),
  editor: lexicalEditor({
    features: () => {
      return [
        UnderlineFeature(),
        BoldFeature(),
        ItalicFeature(),
        OrderedListFeature(),
        UnorderedListFeature(),
        LinkFeature({
          enabledCollections: ['pages'],
          fields: ({ defaultFields }) => {
            const defaultFieldsWithoutUrl = defaultFields.filter((field) => {
              if ('name' in field && field.name === 'url') return false
              return true
            })

            return [
              ...defaultFieldsWithoutUrl,
              {
                name: 'url',
                type: 'text',
                admin: {
                  condition: ({ linkType }) => linkType !== 'internal',
                },
                label: ({ t }) => t('fields:enterURL'),
                required: true,
              },
            ]
          },
        }),
        IndentFeature(),
        EXPERIMENTAL_TableFeature(),
      ]
    },
  }),
  globals: [Header, Footer],
  logger: isProduction ? cloudflareLogger : undefined,
  plugins: [
    ...plugins,
    r2Storage({ bucket: cloudflare.env.R2, collections: { media: true } }),
  ],
  secret: cloudflare.env.PAYLOAD_SECRET || process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})

function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  return import(/* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`).then(
    ({ getPlatformProxy }) =>
      getPlatformProxy({
        environment: process.env.CLOUDFLARE_ENV,
        remoteBindings: process.env.D1_REMOTE_MIGRATION === 'true',
      } satisfies GetPlatformProxyOptions),
  )
}
