# VibeStack

VibeStack helps people get started building software with AI. Answer a short questionnaire to get a personalized stack, a tool guide, and a practical build plan with copy-ready prompts.

## Run locally

Install Node.js 22.23.4 or newer. Node 24 is recommended. Then run

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). Use `npm run dev -- --port 8001` to choose another port.

## Checks

```sh
npm run check
npm run test:e2e
npm run build
```

`check` runs Astro, strict TypeScript checking, and the Node.js tests. `test:e2e` starts the local app on port 8001 and runs the Chromium browser suite. The production build is written to `dist/`. Run `npm run preview` to inspect it locally.

## Project structure

| Location | Purpose |
| --- | --- |
| `src/pages/index.astro` | Static page shell and layout |
| `src/components/QuestionGroup.astro` | Reusable questionnaire controls |
| `src/questions.ts` | Questionnaire definitions |
| `src/main.ts` | Interactive questionnaire, navigation, and result rendering |
| `src/pathway.ts` | Pure recommendation rules and build guidance |
| `src/types.ts` | Shared domain types |
| `src/catalog.ts` | Tool pricing, capabilities, and review dates |
| `src/styles.css` | Tailwind theme, design tokens, and print styles |
| `assets/` | Local artwork and self-hosted fonts with licenses |
| `public/` | Font licenses and static hosting headers |
| `astro.config.ts` | Astro configuration and Tailwind integration |
| `tests/` | TypeScript tests using Node.js |
| `e2e/` | Playwright browser regression tests |
| `docs/` | Product requirements, design system, architecture, and research |

## Development notes

The prototype uses Astro, TypeScript and Tailwind CSS. The recommendation engine runs in the browser, and questionnaire answers are kept in memory. Deploy `dist/` to a static host. The `public/_headers` file supplies security headers on hosts that support it. Configure equivalent Content Security Policy and security headers on other hosts.

Review catalog entries against vendor pages every 90 days. Prices are in USD and can change. Hosting and usage charges may be separate from development subscriptions. Time estimates are rough planning ranges.

The prototype has no accounts, saved profiles, analytics, or backend. It guides users through building their own projects.

## Contributing

See [Contributing.md](Contributing.md) for setup, review, and catalog guidelines.
