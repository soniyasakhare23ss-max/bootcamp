# pw-bootcamp

End-to-end UI test suite built with Playwright for learning and bootcamp exercises.

## Prerequisites

- Node.js 18 or higher
- npm (bundled with Node.js)

## Install

```bash
npm install
npx playwright install
```

The second command downloads the browser binaries Playwright needs.

## Running Tests

Headless (default, fast, CI-friendly):

```bash
npx playwright test
```

Headed (watch the browser as tests run):

```bash
npx playwright test --headed
```

Run a single spec:

```bash
npx playwright test tests/todolist.spec.js
```

## HTML Reports

After a test run, open the generated report:

```bash
npx playwright show-report
```

The report is served from `playwright-report/` at http://localhost:9323.

## Tech Stack

- [Playwright](https://playwright.dev/) test runner
- JavaScript (CommonJS modules)

## Project Structure

```
tests/          Test specs (*.spec.js)
src/pages/      Page Object Models
src/fixtures/   Custom Playwright fixtures and test data
```
