import { existsSync, readFileSync } from 'node:fs'
import { parse } from 'dotenv'

const dotenvFiles = [
  '.env',
  '.env.local',
  ...['production', 'development', 'test'].flatMap((mode) => [
    `.env.${mode}`,
    `.env.${mode}.local`,
  ]),
]

for (const file of dotenvFiles) {
  if (existsSync(file) && Object.keys(parse(readFileSync(file))).some(
    (name) => !name.startsWith('NEXT_PUBLIC_'),
  )) {
    throw new Error(`OpenNext bundles ${file}. Move non-public values to .dev.vars or Worker secrets.`)
  }
}
