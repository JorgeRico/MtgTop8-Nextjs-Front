# MTG Stats — Frontend

Next.js frontend for the [MTG Stats](https://mtg-stats.vercel.app/) website, which tracks Magic: The Gathering tournament and league statistics.

This app consumes the [MTG Top 8 API](https://github.com/JorgeRico/MtgTop8Api) and is deployed on Vercel.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [next-intl](https://next-intl.dev/) for internationalization (`en`, `es`, `cat`)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)
- [EmailJS](https://www.emailjs.com/) (contact form)
- [pdf-lib](https://pdf-lib.js.org/) (decklist PDF export)

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)

### Local setup

1. Create a local environment file:

   ```bash
   cp .env_example .env
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Configure these values in `.env` (see [`.env_example`](./.env_example)):

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the MTG Top 8 API (e.g. `http://localhost:8000/`) |
| `NEXT_PUBLIC_BASE_WEBSITE_URL` | Public base URL for this site (used for SEO/metadata) |
| `NEXT_PUBLIC_MAIL_SERVICE_ID` | EmailJS service ID for the contact form |
| `NEXT_PUBLIC_MAIL_TEMPLATE` | EmailJS template ID for the contact form |
| `NEXT_PUBLIC_MAIL_PUBLIC_ID` | EmailJS public key for the contact form |
| `NEXT_PUBLIC_DECKLIST_PDF_URL` | Decklist PDF template path (default: `/pdf/decklist.pdf`) |

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint and Prettier checks |
| `pnpm test` | Run tests (placeholder) |

## Project structure

```text
src/
  app/         # App Router pages, layouts, route handlers, metadata
  components/  # Shared UI components
  hooks/       # Custom React hooks
  i18n/        # next-intl configuration
  types/       # Shared types, schemas, and constants
  fakeData/    # Placeholder data for loading states
messages/      # Translation catalogs (en.json, es.json, cat.json)
public/        # Static assets (images, fonts, PDF templates)
```

## Related repositories

- API: [MtgTop8Api](https://github.com/JorgeRico/MtgTop8Api)
- Database: [MTGTop8Database](https://github.com/JorgeRico/MTGTop8Database)
- Backoffice API: [MtgTop8-Backoffice-api](https://github.com/JorgeRico/MtgTop8-Backoffice-api)
- Backoffice frontend: [MtgTop8-Backoffice-front](https://github.com/JorgeRico/MtgTop8-Backoffice-front)
- Scraper (Supabase): [MtgTop8Scrapper-Supabase](https://github.com/JorgeRico/MtgTop8Scrapper-Supabase)

## Live site

- [https://mtg-stats.vercel.app/](https://mtg-stats.vercel.app/)
