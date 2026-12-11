import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`products\` ADD \`storefront_kind\` text DEFAULT 'cookbook';`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`gumroad_u_r_l\` text;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`included_recipes\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_storefront_kind\` text DEFAULT 'cookbook';`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_gumroad_u_r_l\` text;`)
  await db.run(sql`ALTER TABLE \`_products_v\` ADD \`version_included_recipes\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`storefront_kind\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`gumroad_u_r_l\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`included_recipes\`;`)
  await db.run(sql`ALTER TABLE \`_products_v\` DROP COLUMN \`version_storefront_kind\`;`)
  await db.run(sql`ALTER TABLE \`_products_v\` DROP COLUMN \`version_gumroad_u_r_l\`;`)
  await db.run(sql`ALTER TABLE \`_products_v\` DROP COLUMN \`version_included_recipes\`;`)
}
