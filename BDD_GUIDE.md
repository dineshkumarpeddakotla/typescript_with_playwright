# BDD Testing with Cucumber and Playwright

This project integrates Behavior-Driven Development (BDD) using Cucumber and Playwright for TypeScript.

## Project Structure

```
features/
├── step_definitions/     # Step implementation files
│   └── playwright.steps.ts
├── support/             # Hooks and utilities
│   ├── hooks.ts        # Before/After test hooks
│   └── world.ts        # Playwright world context
└── *.feature           # Gherkin feature files
```

## Setup

### Install Dependencies

```bash
npm install
```

This installs:
- `@cucumber/cucumber`: BDD framework
- `@playwright/test`: Browser automation and assertions
- `ts-node`: TypeScript execution
- `typescript`: TypeScript compiler

### Configuration Files

- **cucumber.js**: Cucumber configuration with TypeScript support
- **tsconfig.json**: TypeScript configuration for BDD tests
- **playwright.config.ts**: Playwright configuration for standard tests

## Running BDD Tests

### Run all BDD scenarios

```bash
npm run bdd
```

### Run BDD tests in watch mode

```bash
npm run bdd:watch
```

### Run specific feature file

```bash
npm run bdd -- features/playwright.feature
```

### Run tests with specific tags

```bash
npm run bdd -- --tags "@smoke"
```

## Writing BDD Tests

### 1. Create Feature Files (`features/*.feature`)

Use Gherkin syntax to describe behavior:

```gherkin
Feature: User Login
  Scenario: Successful login
    Given I navigate to the login page
    When I enter valid credentials
    Then I should see the dashboard
```

### 2. Define Step Definitions (`features/step_definitions/*.steps.ts`)

Implement steps in TypeScript:

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { PlaywrightWorld } from '../support/world';

Given('I navigate to the login page', async function (this: PlaywrightWorld) {
  await this.navigateTo('https://example.com/login');
});
```

### 3. Using the PlaywrightWorld Context

The `PlaywrightWorld` class provides utilities:

```typescript
await this.navigateTo(url);           // Navigate to URL
await this.getPageTitle();             // Get page title
await this.clickLink(linkName);        // Click link
await this.isHeadingVisible(text);    // Check heading visibility
this.page                              // Direct Playwright page access
```

## Key Features

✅ **Full Gherkin Support** - Write tests in plain English
✅ **TypeScript** - Full type safety in step definitions
✅ **Browser Automation** - Integrated Playwright for cross-browser testing
✅ **Before/After Hooks** - Automatic browser setup and teardown
✅ **HTML Reports** - Cucumber generates beautiful reports
✅ **Easy Extension** - Add new steps and support files as needed

## Example Tests

The `features/playwright.feature` file includes:
- Page title verification
- Link navigation
- Element visibility checks
- Page state validation

## Adding New Tests

1. Create a `.feature` file in `features/` directory
2. Write Gherkin scenarios
3. Run tests - Cucumber will show pending steps
4. Implement step definitions in `features/step_definitions/`
5. Run tests again to verify

## Reports

After running tests, check:
- **cucumber-report.html** - Interactive HTML report
- **cucumber-report.json** - Machine-readable JSON report

## Tips

- Use descriptive scenario names that explain behavior
- Keep steps reusable and atomic
- Avoid technical details in Gherkin (use step definitions for that)
- Tag related scenarios with `@tag` for selective test runs
- Use the PlaywrightWorld class for Playwright instance management

## Standard Playwright Tests

You can still run traditional Playwright tests:

```bash
npm test
```

Tests in `tests/` directory will run with the standard Playwright test runner.

## Resources

- [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)
- [Playwright Documentation](https://playwright.dev/)
- [Gherkin Syntax](https://cucumber.io/docs/gherkin/)
