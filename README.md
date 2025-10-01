# Playwright Boilerplate (TypeScript)

A minimal **TypeScript + Playwright** testing boilerplate, designed to run automated tests against the [Playwright Playground]() [(GitHub)](https://github.com/jordan-willss/playwright-playground).

This repo provides a clean, ready-to-use starting point for writing **end-to-end (E2E) browser automation tests** in interviews or practice sessions.

The intention is that this gives a candidate the opportunity to express their skill, therefore, at no point should AI be used for any reason to solve or aid in the completion of tasks. 

**Note: The Playwright Playground website is only active between 9am and 5pm UK time** 

---

## ⚙️ Prerequisites

Before running this boilerplate, ensure you have the following installed:

* **Visual Studio Code (VS Code)**: [Download here](https://code.visualstudio.com/)
* Recommended: Install the **Playwright Test for VS Code** extension to run and debug tests directly from the Extensions tab.
* **Node.js** (v16+ recommended): [Download here](https://nodejs.org/)
* **Git**: [Download here](https://git-scm.com/)
* A modern browser (Chromium, Firefox, WebKit) will be installed automatically via Playwright.

---

## Features

* TypeScript support out of the box
* Pre-configured with `@playwright/test`
* Simple folder structure (`tests/` by default)
* Works with the **local Interview Playground** app (no external dependencies)
* Example test included (`tests/example.spec.ts`)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/jordan-willss/playwright-typescript-boilerplate
cd playwright-boilerplate
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Create and run tests

In this repo, to run the tests:

```bash
npx playwright test
```

The base URL for creating tests is [https://playwright-playground-9d776.web.app](https://playwright-playground-9d776.web.app).

---

## Project Structure

```
playwright-boilerplate/
├── tests/
│   └── example.spec.ts   # Example Playwright test (Selector Practice page)
├── playwright.config.ts  # Playwright test runner config
├── package.json
├── tsconfig.json
└── README.md
```

---

## Example Test

`tests/example.spec.ts`

```ts
import { test, expect } from '@playwright/test';

test.describe('Selector Practice', () => {
  test('clicks third card action using nth-child selector', async ({ page }) => {
    await page.goto('/selectors');
    const thirdAction = page.locator('...');
    await thirdAction.click();
    await expect(page.locator('...')).toHaveText('1');
  });
});
```

---

## Candidate Instructions

1. Clone this repo and the **Interview Playground** repo locally.
2. Connect to the playground at `https://playwright-playground-9d776.web.app/`.
3. Write tests inside `tests/` for each playground page:
   * **Selector Practice**: practice robust CSS selectors (`nth-child`, `[attr=]`, sibling selectors, etc.)
   * **Interaction Lab**: form fields, checkboxes, file upload, disabled states
   * **Dynamic Content**: waiting for delayed elements, load more, slow network simulation
   * **Flaky Elements**: handle optional/seeded UI elements gracefully
   * **Multi-step Flow**: complete multi-step form and validate submission
   * **Advanced Selectors**: use `[attr^=]`, `[attr$=]`, `:checked`, etc.
4. Use **CSS selectors only** (no XPath, no JS evaluation, no text-only).
5. Use the **seed parameter** (`?seed=123&deterministic=1`) or **debug panel** to reproduce flaky/random behaviors.
6. Run tests with:

```bash
npx playwright test
```

---

## Scoring Rubric

* **Selectors (0–3 pts)**: correctness, resilience, variety of techniques
* **Reliability (0–3 pts)**: waits, handling dynamic/flaky UI
* **Coverage (0–3 pts)**: how many tasks/pages completed
* **Code Quality (0–3 pts)**: readability, structure, consistency

---

## Documentation

* [Playwright Docs](https://playwright.dev/docs/intro)
* [Test Runner](https://playwright.dev/docs/test-intro)