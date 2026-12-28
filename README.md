This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Server configuration

Copy `.env.example` to `.env.local` for local use. Set `STRIPE_SECRET_KEY`
in the server environment for checkout and use a test key in development.
Set `SANITY_TOKEN` only if the dataset requires authenticated reads. Use a
read-only token. The image builder uses public project metadata only.

Set the same names in Vercel for each applicable environment and redeploy
after changes. Never use a public prefix for either secret. Replace any
previously committed key at the provider. Checkout redirects to the hosted
URL from Stripe and requires no browser key.

## Getting Started

Use Node.js 24 for the storefront and Sanity Studio. Install each project separately with `npm ci` in the root and in `sanity-project/`. Run `npm run build` in each directory to check the production builds.

To start the storefront, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
