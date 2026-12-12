# Playwright Book Code Companion v1.0

This repository contains runnable Playwright code aligned with the book version 1.0 examples.

The book v1.0 text uses Sauce Demo-style learning scenarios. This repository runs those scenarios against the included local `demo-app` so the examples are reproducible without depending on an external website.

## Book version and verification

Download the book v1.0 code from the [`book-v1.0.0` tag](https://github.com/somnuk2/playwright-book/tree/book-v1.0.0) or as a [ZIP archive](https://github.com/somnuk2/playwright-book/archive/refs/tags/book-v1.0.0.zip).

Verified locally on Windows on 2026-12-12 with Playwright 1.60.0 against the code committed as `870dc73d1af3da5d278f9acd190e662d1b6e12c8`. The full-suite run waits for products to load before sorting in `tests/specs/catalog/sort_and_add.spec.ts`; this test synchronization is included in the tagged commit.

The root suite covers the chapter tests and legacy book examples:

```bash
npx playwright test --workers=4 --reporter=json
```

| Project | Browser/profile | Passed | Skipped | Failed |
| --- | --- | ---: | ---: | ---: |
| `chromium` | Desktop Chrome | 49 | 0 | 0 |
| `firefox` | Desktop Firefox | 47 | 2 | 0 |
| `webkit` | Desktop Safari | 49 | 0 | 0 |
| `mobile-chrome` | Pixel 5 emulation (Chromium) | 49 | 0 | 0 |
| **Total** | | **194** | **2** | **0** |

Firefox skips the two mobile-only viewport/geolocation examples. The separate Chapter 6 example suite also passed all four cases on each configured project (`chromium`, `firefox`, `webkit`, `mobile-chrome`, and `mobile-safari`; 20 passed total):

```bash
npx playwright test --config=examples/chapter-06/playwright.config.js --workers=4 --reporter=json
```

The Chapter 6 cross-platform workflow is enabled at `.github/workflows/chapter-06-cross-platform.yml`. Its [successful run](https://github.com/somnuk2/playwright-book/actions/runs/48934203068) completed all 15 jobs across Ubuntu 24.04, macOS, and Windows on commit `5a2863de07211e632b6063a184dee7639977c2ce`.

## Install

```bash
npm ci
npx playwright install
```

## Run

```bash
npm test
npm run test:v1
npm run test:v1:auth
npm run test:v1:catalog
npm run test:v1:checkout
npm run test:v1:api
```

## Chapter 6 JavaScript example

See [the Chapter 6 example](examples/chapter-06/README.md) for the five-project configuration and cross-platform workflow.

## Main legacy paths used by book v1.0

- `tests/pages/`
- `tests/specs/auth/login.spec.ts`
- `tests/specs/catalog/sort_and_add.spec.ts`
- `tests/specs/checkout/checkout_happy.spec.ts`
- `tests/api/products.spec.ts`
- `tests/e2e/`
- `tests/fixtures/global-setup.ts`
