# Edgeverve Business Solutions: Company Website

**Live site: [edgevervebs.org](https://edgevervebs.org)**

The company website for **Edgeverve Business Solutions Ltd (EBSL)**, a technology consultancy. This is a full rebuild of the old static HTML/PHP site in Next.js 16, covering services, product pages (including **Phlyp Pay**, EBSL's QR payments product), careers, consultations, media and contact.

## Highlights

- **Legacy migration without losing search traffic:** every old `.html` URL is 301-redirected to its new route in `next.config.ts`.
- **One form backend for the whole site:** contact, consultation, careers and newsletter forms all post to a single Next.js route handler (`app/api/forms/route.ts`). Each submission sends a team notification and a branded confirmation email; careers applications attach the applicant's CV.
- **Pluggable email providers:** ZeptoMail (recommended for Nigeria), Resend or SMTP via Nodemailer. Newsletter sign-ups sync to Brevo.
- **Spam protection:** honeypot field, minimum time-to-submit, and a per-IP rate limit.
- **SEO built in:** generated sitemap, robots file and Open Graph images.
- **Interactive front end:** a draggable 3D globe (Three.js), GSAP animations and Lenis smooth scrolling, tuned for performance.

## Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Email | Nodemailer, ZeptoMail / Resend / SMTP, Brevo |
| Motion & 3D | Three.js, GSAP, Lenis |
| Styling | Single CSS design system in `app/globals.css` |

## Getting started

```bash
npm install
cp .env.example .env.local   # then set the email variables below
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run typecheck            # TypeScript check
```

### Email configuration

Set **one** provider: `ZEPTO_TOKEN`, `RESEND_API_KEY`, or `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS`. Then set `TEAM_EMAIL` and `HR_EMAIL`. For the newsletter, add `BREVO_API_KEY` and `BREVO_LIST_ID`. Without a provider, development logs emails to the console and production returns an error.

## Where things live

| What | Where |
|---|---|
| Phone, email, address, social handles, stats counters, Tawk ID | `lib/site.ts` |
| Service catalogue and nav menu | `lib/site.ts` (`services`, `nav`) |
| Service detail page copy | `lib/service-detail.ts` |
| Insights and case studies | `lib/insights.ts` |
| Team members and job openings | `lib/people.ts` (sections render automatically once filled) |
| Design tokens and all styles | `app/globals.css` |
| Form handler (all forms) | `app/api/forms/route.ts` |
| Sitemap, robots, OG image | `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` |
| Old `.html` URLs → new routes (301) | `next.config.ts` |

Content still waiting on real values is marked `TODO(EBSL)` in the code.

## Author

Built by **Eric Alli-Balogun**, full-stack engineer at Edgeverve Business Solutions Ltd. [ericalli.online](https://ericalli.online) · [GitHub](https://github.com/Ericallibalogun)
