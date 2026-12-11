# BatchCode Technologies

A responsive technology company website built with Next.js App Router, React JSX, Tailwind CSS v4 and Lucide React.

## Requirements
- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Preview a production build

```bash
npm run build
npm run preview
```

Open http://localhost:3000. The preview command serves the production build and must be run after `npm run build`.

## Before publishing
1. Replace the demo portfolio cards with real projects and screenshots.
2. Update the WhatsApp number in `src/data/siteData.ts`.
3. Confirm the business email, WhatsApp number and social links.
4. Verify domain ownership and trademark availability for BatchCode Technologies.
5. Add a privacy policy if you collect and store visitor information.
6. Connect a domain and deploy to Netlify.

## Notes
- The project enquiry form submits through Web3Forms. Its public access key is stored in `siteData.js` and can be overridden with `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
- The form uses Web3Forms' zero-config hCaptcha integration. Enable hCaptcha in the Web3Forms dashboard for the access key before publishing.
- Pricing and portfolio content are editable demo content. Confirm scope and prices before sharing with clients.
- The external Unsplash images are illustrative placeholders. Replace them with your own licensed assets before launch.
