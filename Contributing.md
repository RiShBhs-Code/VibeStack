# Contributing to VibeStack

Thanks for helping improve VibeStack. Read the [product requirements](docs/PRD.md), [design system](docs/Design.md), and [architecture](docs/Architecture.md) before making changes.

## Set up locally

Install Node.js 22.23.4 or newer. The version in `.nvmrc` is recommended.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open http://127.0.0.1:8000. Run `npm run check` and `npm run build` before submitting a pull request.
Run `npm run test:e2e` for Chromium browser tests covering questionnaire flows, copy actions, navigation, printing, mobile behavior and axe accessibility checks.

## Make a change

1. Search [GitHub Issues](https://github.com/RiShBhs-Code/VibeStack/issues) for existing work. Open an issue to discuss larger changes.
2. Create a branch from `main` and keep the change focused.
3. Keep recommendation rules in `src/pathway.ts`, shared types in `src/types.ts`, and tool information in `src/catalog.ts`.
4. Follow the design tokens and responsive styles in `src/styles.css`. Check keyboard navigation and both themes when changing the interface.
5. Add or update tests in `tests/` when changing recommendation behavior.
6. Open a pull request describing the change, how you verified it, and any remaining limitations.

## Catalog updates

Verify prices and limits against the vendor's official pages. Update the source URL and checked date in the catalog. Prices can change, and hosting and usage charges may be separate. The maintainer reviews entries every 90 days.

## Privacy and security

Keep API keys, credentials, and personal data out of commits, screenshots, and issue reports. V1 keeps questionnaire answers in the browser. Report security concerns privately to the maintainer through GitHub's private vulnerability reporting if available.
