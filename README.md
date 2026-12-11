# Cloudflare Store

A storefront with Payload CMS, a product catalog, editable pages, customer accounts, carts, and orders. It combines Payload's official [Cloudflare D1](https://github.com/payloadcms/payload/tree/v3.96.0/templates/with-cloudflare-d1) and [ecommerce](https://github.com/payloadcms/payload/tree/v3.96.0/templates/ecommerce) templates. It runs on Cloudflare Workers with D1 for data and R2 for uploads.

## Run locally

Use Node.js 24.22.3 LTS and pnpm 12. You don't need Cloudflare or Stripe credentials to run locally.

```sh
pnpm install
cp .dev.vars.example .dev.vars
openssl rand -hex 32
```

Put the generated value in `PAYLOAD_SECRET` in your local `.dev.vars`, then run:

```sh
pnpm migrate:local
pnpm dev
```

- Open [localhost:3000/admin](http://localhost:3000/admin) and create the first admin.
- In **Products**, publish a product with a price and positive inventory. Upload product images in **Media**. Published products appear at [localhost:3000/shop](http://localhost:3000/shop).
- See **Cookbook storefront** below for the homepage, catalog, navigation, and theme entry points.

The dev admin has a demo seed button. It **replaces** demo-related data; use only with a disposable local database. It is disabled in production.

Keep private values out of `.env*`: OpenNext bundles these files into the Worker. Use `.dev.vars` for Wrangler local secrets, and store live credentials as Worker secrets. Optional public settings can go in `.env` using `.env.example`.

To enable authenticated CMS previews, set a separate `PREVIEW_SECRET` in the shell for `pnpm dev`, or as a Worker secret on Cloudflare.

## Check the Worker

```sh
pnpm test:int
pnpm build:worker
pnpm exec wrangler deploy --dry-run
pnpm preview
```

The preview uses local bindings. To test browser login and checkout callbacks in preview, use the same origin for `NEXT_PUBLIC_SERVER_URL` at build time and the preview URL. Changing the configured D1 ID can change which local database Wrangler opens; run `pnpm migrate:local` again if needed.

## Deploy on Cloudflare

1. Authenticate Wrangler against your Cloudflare account. Create a D1 database and an R2 bucket for the store and update their identifiers in `wrangler.jsonc`. Keep the `D1` and `R2` binding names. R2 requires account activation even if usage stays within its free tier.
2. Use a fresh production `PAYLOAD_SECRET`. Provision it as a Worker secret; don't commit it. For the initial deploy, you can use Wrangler's `deploy --secrets-file` with a private file containing only the production secrets.
3. With a local `.dev.vars` set up as above, run `pnpm deploy:database` to apply Payload migrations to remote D1. Set `NEXT_PUBLIC_SERVER_URL` to the public Worker URL or custom domain **before** running `pnpm build:worker`. Deploy with Wrangler once the build and dry run succeed.
4. Open `/admin` and create the first admin before sharing the store URL. This setup screen is accessible to visitors until you complete it, so set it up in a restricted environment if others can reach the URL.

### Updates

CMS edits go live without a code deploy. For theme or code changes, set the public URL as above, then run `pnpm deploy:app` after checking the build. If you changed the database schema, first generate a migration with `pnpm payload migrate:create <name>`, test it locally, and apply it to remote D1. A Git push alone does not deploy this project.

### Payments

Browsing and carts work without Stripe; checkout displays an unavailable message. To take payments, set `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` at build time and add `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOKS_SIGNING_SECRET` as Worker secrets. The Stripe webhook address is `/api/payments/stripe/webhooks`. Test a full checkout in Stripe test mode before using live keys. Configure an email adapter before relying on password reset emails.

### Costs

Hosting can fit within Workers, D1, and R2 free allowances, but server rendering and admin requests may hit the [Workers Free per-request CPU limit](https://developers.cloudflare.com/workers/platform/limits/#cpu-time). Stripe charges payment processing fees. A custom domain is optional and may have a separate cost.

## Cookbook storefront

Set `NEXT_PUBLIC_STORE_NAME` to replace the working brand, Table & Thyme. The storefront palette is in `src/storefront/storefront.css`. The illustrated covers still contain the wordmark embedded in the source images.

The storefront catalog and display prices are defined in src/storefront/catalog.ts. Keep the displayed prices in sync with Gumroad. Add the public Gumroad URL for each cookbook, bundle, and the free sample to src/storefront/gumroad.ts. The storefront links directly to Gumroad checkout for configured products. Upload the PDFs to the corresponding Gumroad products for receipt and download delivery.
