# Playwright Book Code Companion v1.0

This repository contains runnable Playwright code aligned with the book version 1.0 examples.

The book v1.0 text uses Sauce Demo-style learning scenarios. This repository runs those scenarios against the included local `demo-app` so the examples are reproducible without depending on an external website.

## Book version and verification

Download the book v1.0 code from the [`book-v1.0.0` tag](https://github.com/somnuk2/playwright-book/tree/book-v1.0.0) or as a [ZIP archive](https://github.com/somnuk2/playwright-book/archive/refs/tags/book-v1.0.0.zip).

Verified locally on Windows on 2026-12-12 with Playwright 1.60.0. The source commit was `68d6e0aa3e1aa122c32b0db8127e5a86bf019301`. The full-suite run included a local test-only readiness wait in `tests/specs/catalog/sort_and_add.spec.ts`; that uncommitted test adjustment is not part of the tagged commit.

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

These are Windows-local results, not cross-platform CI results. The Chapter 6 workflow is provided as a template to copy into `.github/workflows`; GitHub currently reports no enabled workflows or workflow runs for this repository, so there is no real Actions run to link.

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
