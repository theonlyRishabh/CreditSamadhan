# EMI Studio

A precise, private loan EMI calculator for planning monthly instalments, interest cost and amortization schedules. Built as a single-page React application with a warm, editorial interface and no backend.

![EMI Studio — light theme](docs/preview-light.png)

## Highlights

- **Live reducing-balance math** — principal, rate and tenure stay in sync; the EMI, charts and schedule update as you type.
- **Scenario presets** — Personal, Home and Car starting points, plus full manual control.
- **Saved plans** — keep up to 8 calculations in the browser, reload them, or clear them with a confirmation step.
- **Insights** — principal-versus-interest donut and an outstanding-balance chart, lazy-loaded to keep the initial bundle lean.
- **Amortization schedule** — month-by-month table with search, pagination, expandable mobile rows and CSV export.
- **Shareable summary** — copy a plain-text plan or use the Web Share API where available, with a clipboard fallback.
- **Light and dark themes** — persisted in localStorage, respects the system preference, and applies before first paint.
- **Private by default** — no accounts, analytics, cookies or network requests. Every calculation and saved plan stays on the device.
- **Accessible and responsive** — skip link, labelled controls, visible focus states, live regions, reduced-motion support and layouts verified from 360px upward.

## Tech stack

- React 18 and TypeScript (strict)
- Vite 6
- Tailwind CSS 3 with CSS-variable design tokens
- Framer Motion for purposeful motion
- React Hook Form with Zod validation
- Recharts for data visualization
- Vitest and React Testing Library

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the printed local URL, usually `http://localhost:5173`.

## Scripts

| Command             | Description                                      |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Start the Vite development server                |
| `npm run build`     | Type-check and create a production build in `dist` |
| `npm run preview`   | Preview the production build locally             |
| `npm run test`      | Run the Vitest suite once                        |
| `npm run test:watch`| Run tests in watch mode                          |
| `npm run typecheck` | Type-check the project without emitting files    |

## Project structure

```
src/
  components/
    layout/       Header, hero, footer
    calculator/   Inputs, presets, calculator section
    results/      EMI panel and summary metrics
    insights/     Donut and balance chart sections
    schedule/     Schedule section wrapper
    tables/       Paginated, searchable amortization table
    saved/        Saved-plan cards and empty state
    about/        Methodology and disclaimer content
    charts/       Lazy-loaded Recharts components
    ui/           Buttons, fields, sliders, reveals, skeletons
  context/        Calculator and toast providers
  data/           Site metadata, presets, chart colors
  hooks/          Form state, theme, storage, active section
  utils/          EMI, amortization, currency, CSV, share, storage
  tests/          Unit and component tests
  index.css       Design tokens, base styles, motion primitives
```

## How the EMI is calculated

EMI Studio uses the standard reducing-balance formula:

```
EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
```

- `P` is the principal loan amount.
- `R` is the monthly interest rate: annual rate ÷ 12 ÷ 100.
- `N` is the total number of monthly instalments.

At 0% interest the EMI is the principal divided evenly across the tenure. Results are rounded to the nearest rupee. The amortization schedule adjusts the final instalment so the closing balance lands exactly on zero.

Accepted ranges:

| Field        | Range                  |
| ------------ | ---------------------- |
| Loan amount  | ₹1,000 – ₹10,00,00,000 |
| Annual rate  | 0% – 36%               |
| Tenure       | 1 – 360 months         |

## Privacy

EMI Studio makes no network requests after the page loads. Theme preference and saved plans are stored under two localStorage keys:

- `emi-studio-theme`
- `emi-studio-calculations`

Clearing site data removes everything.

## Customization

- **Site links** — the GitHub URL is defined in `src/data/site.ts`.
- **Presets** — edit `src/data/presets.ts`.
- **Design tokens** — colors, radii and shadows live in `src/index.css`; the Tailwind theme extends them in `tailwind.config.ts`.
- **Metadata** — update the canonical URL and Open Graph image path in `index.html`, and replace `public/og.png` with your own 1200×630 image.
- **Preview images** — `docs/preview-light.png` and `docs/preview-dark.png` are used by this README.

## Testing

```bash
npm run typecheck
npm run test
npm run build
```

The suite covers the EMI formula, zero-interest handling, amortization closure, currency parsing and formatting, CSV generation, and key calculator interactions. The interface was additionally exercised end-to-end in a real browser at desktop, tablet and mobile widths, in both themes.

## Deployment

The output in `dist` is fully static and can be hosted on Vercel, Netlify, Cloudflare Pages, or any static file server.

For GitHub Pages, set the Vite `base` option to your repository path before building:

```ts
// vite.config.ts
export default defineConfig({
  base: "/emi-studio/",
  // ...
});
```

## Disclaimer

EMI Studio is an educational calculator. Figures are estimates and do not constitute a loan offer or financial advice. Actual EMIs depend on the lender's terms, fees and disbursement dates.
