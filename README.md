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
- The project enquiry form submits to Netlify Forms. Keep `public/__forms.html` in place so Netlify can detect the form during deployment. The form field names in that file must stay in sync with `ContactForm.jsx`.
- The enquiry form uses Netlify's built-in reCAPTCHA v2. Enable reCAPTCHA in the Netlify site settings before publishing.
- In the Netlify site settings, enable form detection and redeploy the site. To receive email, add an email notification for the `project-enquiry` form and send it to `info@batchcodetechnologies.com`; submissions are also available in the Netlify Forms dashboard.
- Pricing and portfolio content are editable demo content. Confirm scope and prices before sharing with clients.
- The external Unsplash images are illustrative placeholders. Replace them with your own licensed assets before launch.
