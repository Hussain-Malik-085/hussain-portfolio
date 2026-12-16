# Hussain Malik · Developer Portfolio

Personal portfolio for Hussain Malik, a full-stack and mobile application developer based in Pakistan. The site includes a home page, a professional profile, contact and availability details, and case studies for Canoja, IOU Marker, and ShareGo.

## Technology stack

- **Framework** — Next.js with the App Router, React, and TypeScript
- **Styling** — Tailwind CSS, Instrument Serif, and Manrope
- **Motion and icons** — Framer Motion and Lucide
- **Publishing** — Next.js metadata, Open Graph image, sitemap, and Vercel deployment

## Local setup

Use Node.js 20.9 or later and npm.

```sh
git clone https://github.com/Hussain-Malik-085/hussain-portfolio.git
cd hussain-portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The application runs locally without API keys or environment variables.

### Production preview

```sh
npm run build
npm start
```

## Editing portfolio content

Edit [lib/portfolio.ts](lib/portfolio.ts) to update your profile, contact links, résumé, and project details. Store approved public images and documents under `public/` and reference their public paths in the configuration.

The site currently displays a monogram, labels missing contact details, and offers a downloadable plain-text résumé preview. Add your portrait, résumé PDF, contact details, and approved ShareGo screenshot before publishing. Use each project’s `individual` and `team` fields for verified contributions. Canoja uses its published product concept, and IOU Marker uses a screenshot of its public website.

## Deploying to Vercel

1. Import this repository and select `main` as the production branch.
2. Use the Next.js framework preset and the default build settings.
3. If using a custom domain, set `SITE_URL` in the production environment to its full origin, such as `https://portfolio.example.com`. Otherwise, the app uses the Vercel production URL when available.
4. Deploy and check the published pages, Open Graph metadata, and sitemap.

`SITE_URL` sets the canonical origin for page metadata and the sitemap.
