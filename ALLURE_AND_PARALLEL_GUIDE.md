# Allure Reports & Parallel Execution Guide

## Overview

This guide covers:
1. **Allure Reports Integration** - Professional test reporting with artifacts
2. **Logging System** - Detailed test execution logs
3. **Screenshot Capture** - Automatic and manual screenshots
4. **Parallel Execution** - Running tests concurrently for faster execution

---

## Table of Contents

1. [Installation](#installation)
2. [Running Tests with Allure Reports](#running-tests-with-allure-reports)
3. [Logging System](#logging-system)
4. [Screenshot Capture](#screenshot-capture)
5. [Parallel Execution](#parallel-execution)
6. [Report Generation](#report-generation)
7. [Examples](#examples)
8. [Best Practices](#best-practices)

---

## Installation

### Step 1: Install Dependencies

```bash
npm install
```

### Dependencies Added:
- `allure-commandline@^2.25.0` - Allure CLI for report generation
- `allure-cucumber10-formatter@^1.7.1` - Cucumber formatter for Allure
- `winston@^3.11.0` - Advanced logging library

---

## Running Tests with Allure Reports

### Basic Commands

```bash
# Run tests normally (will generate logs and screenshots)
npm run bdd

# Run tests in watch mode
npm run bdd:watch

# Run tests in parallel (4 workers)
npm run bdd:parallel

# Generate and open Allure report
npm run allure:report
```

### Report Artifacts Generated

```
allure-results/          # Allure test results (raw data)
├── attachments/         # Screenshots, HTML dumps, logs
│   ├── *.png           # Failed test screenshots
│   ├── *.html          # HTML page dumps
│   └── *.txt           # Test logs
└── *-result.json       # Test result metadata

screenshots/            # All captured screenshots
├── homepage_*.png
├── *_FAILED.png        # Failure screenshots
└── ...

html-dumps/             # HTML page content dumps
├── *_FAILED.html
└── ...

logs/                   # Test execution logs
├── scenario_*.log
└── ...
```

---

## Logging System

### Logger Class API

The `Logger` class provides structured logging for your tests:

```typescript
import { Logger } from '../support/logger';

// Initialize logger (done automatically in Before hook)
Logger.initialize();

// Log messages at different levels
Logger.info('Informational message');
Logger.warn('Warning message');
Logger.error('Error message', errorObject);
Logger.debug('Debug message');

// Start logging for a scenario
Logger.startScenarioLogging('Scenario Name');

// Log specific event types
Logger.logPageState(url, pageTitle);
Logger.logElementAction('click', 'button#submit');
Logger.logAssertion('expected', 'actual', passed);

// Write logs to file
Logger.writeScenarioLogs('Scenario Name');

// Get all logs for a scenario
const allLogs = Logger.getScenarioLogs('Scenario Name');
```

### Using Logger in Step Definitions

```typescript
import { Given } from '@cucumber/cucumber';
import { PlaywrightWorld } from '../support/world';
import { Logger } from '../support/logger';

Given('I do something', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  
  Logger.info('Starting action', scenarioName);
  // ... do something ...
  Logger.info('Action completed', scenarioName);
});
```

### Using Logger in PlaywrightWorld

All world methods automatically log their actions:

```typescript
// These methods automatically log:
await this.navigateTo(url);        // Logs navigation and page state
await this.clickLink(name);        // Logs element action
await this.isHeadingVisible(text); // Logs element search
```

### Log Levels

| Level | Color | Usage | Example |
|-------|-------|-------|---------|
| INFO | Cyan | Informational messages | Navigation, actions completed |
| WARN | Yellow | Warning conditions | Non-critical issues |
| ERROR | Red | Error conditions | Failed assertions, exceptions |
| DEBUG | Gray | Debugging information | Variable values, state |

---

## Screenshot Capture

### Automatic Screenshot on Failure

When a test fails, the framework automatically captures:
1. **Full Page Screenshot** - `screenshots/<scenario>_*_FAILED.png`
2. **HTML Dump** - `html-dumps/<scenario>_*_FAILED.html`
3. **Logs** - `logs/<scenario_*.log`

### Manual Screenshots in Tests

#### Using PlaywrightWorld Method

```typescript
// In step definitions
Then('I capture the current state', async function (this: PlaywrightWorld) {
  await this.takeScreenshot('page-state');
});
```

#### Feature File Example

```gherkin
Scenario: Capture screenshots during test
  Given I navigate to the Playwright website
  Then I take a screenshot named "homepage"
  When I click on the "Get started" link
  Then I take a screenshot named "documentation-page"
```

### Screenshot Methods

```typescript
// Simple screenshot (full page)
await this.page?.screenshot({ path: 'screenshot.png', fullPage: true });

// Specific element screenshot
await element.screenshot({ path: 'element.png' });

// Using the world method (includes logging)
await this.takeScreenshot('meaningful-name');
```

### Screenshot Storage

```
screenshots/
├── homepage_2026-02-14T10-30-45-123Z.png
├── page-state_2026-02-14T10-30-46-456Z.png
└── installation-page_2026-02-14T10-30-47-789Z_FAILED.png
```

---

## Parallel Execution

### Running Tests in Parallel

```bash
# Run with 4 parallel workers (default)
npm run bdd:parallel

# Run all tests with default parallel setting
npm run bdd
```

### Configuration

Edit `cucumber.js` to change parallel workers:

```javascript
module.exports = {
  default: {
    // ... other config ...
    parallel: 4,  // Number of parallel workers
  }
};
```

### Parallel Execution Best Practices

✅ **DO:**
- Use unique test data for each scenario
- Avoid shared resources (ports, files, databases)
- Ensure browser instances are isolated
- Use scenario-specific directories for logs/screenshots

❌ **DON'T:**
- Share global state between scenarios
- Write to the same files from multiple workers
- Use hardcoded port numbers
- Depend on test execution order

### Sequential Execution

For debugging, run tests sequentially:

```bash
# Use sequential config
npm run bdd -- --profile sequential
```

Or modify cucumber.js:

```javascript
module.exports = {
  sequential: {
    // ... config ...
    parallel: 1,  // Disable parallelization
  }
};
```

### Monitoring Parallel Execution

During parallel execution, you'll see:
- Worker IDs in logs: `[PID:12345]`
- Progress bar showing concurrent progress
- Individual scenario results as they complete

```
[1] Running scenario: User Login
[2] Running scenario: Product Search
[3] Running scenario: Checkout Flow
[1] ✓ User Login completed
[4] Running scenario: Payment Process
...
```

---

## Report Generation

### Generate Allure Report

```bash
# Generate and open the report
npm run allure:report

# Or manually
allure generate allure-results --clean -o allure-report
allure open allure-report
```

### Report Contents

The Allure report includes:

- **Test Statistics** - Pass/fail/skip rates
- **Timeline** - Test execution timeline
- **Categories** - Group tests by type
- **Failures** - Detailed failure information
- **Attachments** - Screenshots, logs, HTML dumps
- **History** - Historical test trends

### Report Artifacts

Each test in the report can include:

1. **Screenshots** - Visual evidence of test state
2. **Logs** - Detailed test execution logs
3. **HTML Dumps** - Page content at failure point
4. **Metadata** - Test parameters, duration, environment

---

## Examples

### Example 1: Test with Logging

```typescript
// features/step_definitions/example.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { PlaywrightWorld } from '../support/world';
import { Logger } from '../support/logger';

Given('I navigate to login page', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info('Navigating to login page', scenarioName);
  await this.navigateTo('https://app.example.com/login');
  Logger.info('Login page loaded', scenarioName);
});

When('I enter credentials {string} and {string}', 
  async function (this: PlaywrightWorld, email: string, password: string) {
    const scenarioName = this.scenario?.name || 'unknown';
    Logger.info(`Entering credentials: ${email}`, scenarioName);
    
    await this.page?.fill('input[name="email"]', email);
    Logger.logElementAction('fill', 'input[name="email"]', scenarioName);
    
    await this.page?.fill('input[name="password"]', password);
    Logger.logElementAction('fill', 'input[name="password"]', scenarioName);
    
    Logger.info('Credentials entered', scenarioName);
});

Then('I should be logged in', async function (this: PlaywrightWorld) {
  const scenarioName = this.scenario?.name || 'unknown';
  Logger.info('Verifying login success', scenarioName);
  
  const dashboardVisible = await this.page?.isVisible('.dashboard');
  Logger.logAssertion('dashboard visible', 'dashboard visible', !!dashboardVisible, scenarioName);
  
  expect(dashboardVisible).toBeTruthy();
  Logger.info('Login verified successfully', scenarioName);
});
```

### Example 2: Feature with Screenshots

```gherkin
Feature: Login with Screenshots
  Scenario: User login flow
    Given I navigate to the Playwright website
    Then I take a screenshot named "initial-page"
    When I click on the "Get started" link
    Then I take a screenshot named "after-navigation"
    And I log a message to the report "Navigation completed"
```

### Example 3: Parallel Execution

```bash
# Run these scenarios in parallel (2 workers at a time)
npm run bdd:parallel

# Output:
# [PID 12345] Running: User Login
# [PID 12346] Running: Product Search  
# [PID 12345] ✓ User Login (2.3s)
# [PID 12347] Running: Checkout Flow
# [PID 12346] ✓ Product Search (1.8s)
# ...
# 
# 15 scenarios, 15 passed
# Total time: 8.2s (parallel) vs 22.1s (sequential)
```

---

## Best Practices

### 1. Meaningful Log Messages

```typescript
// ❌ Bad
Logger.info('Clicked', scenarioName);

// ✅ Good
Logger.info('Clicked login button to proceed', scenarioName);
```

### 2. Screenshot Naming

```typescript
// ❌ Bad
await this.takeScreenshot('step1');

// ✅ Good
await this.takeScreenshot('after-login-success');
```

### 3. Log Level Usage

```typescript
// ✅ Correct usage
Logger.info('Page loaded successfully');      // Normal flow
Logger.warn('Element took longer to appear');  // Potential issue
Logger.error('Login failed', error);           // Test failure
Logger.debug('Page URL: ' + url);              // Debugging
```

### 4. Screenshot Strategy

```typescript
// Capture at critical points
await this.takeScreenshot('before-submission');     // Before action
await this.takeScreenshot('after-submission');      // After action
await this.takeScreenshot('error-message');        // On error
```

### 5. Parallel Test Isolation

```typescript
// ✅ Good - unique data per scenario
const uniqueEmail = `user-${Date.now()}@example.com`;

// ❌ Bad - shared data
const email = 'testuser@example.com';
```

### 6. Cleanup

```typescript
// Ensure proper cleanup in After hooks
After(async function (this: PlaywrightWorld) {
  Logger.info('Cleaning up resources');
  await this.closeBrowser();
  Logger.info('Cleanup completed');
});
```

---

## Troubleshooting

### Screenshots Not Appearing

```bash
# Check if screenshots directory exists
ls -la screenshots/

# Check file permissions
chmod 644 screenshots/*.png
```

### Logs Not Written

```bash
# Check logs directory
ls -la logs/

# Verify scenario name is passed correctly
Logger.startScenarioLogging('Exact Scenario Name');
Logger.writeScenarioLogs('Exact Scenario Name');
```

### Allure Report Generation Failed

```bash
# Clean up results and regenerate
rm -rf allure-report/
npm run allure:report

# Or manually
allure generate allure-results --clean -o allure-report
```

### Parallel Tests Failing

```bash
# Run sequentially to diagnose
npm run bdd -- --profile sequential

# Check for shared resources or race conditions
# Ensure each scenario uses unique test data
```

---

## File Structure

```
features/
├── step_definitions/
│   ├── playwright.steps.ts     # Main steps
│   └── logging.steps.ts        # Logging/screenshot steps
├── support/
│   ├── world.ts               # PlaywrightWorld with logging
│   ├── hooks.ts               # Screenshot on failure
│   ├── logger.ts              # Logger utility
│   └── allure-reporter.ts     # Allure integration
└── *.feature                  # Feature files

allure-results/               # Generated test results
├── attachments/              # Screenshots, logs, HTML
└── *-result.json            # Test metadata

screenshots/                  # Captured screenshots
logs/                         # Test logs
html-dumps/                   # HTML page dumps
```

---

## Quick Reference

### Common Commands

```bash
npm run bdd              # Run tests
npm run bdd:watch       # Watch mode
npm run bdd:parallel    # Parallel (4 workers)
npm run allure:report   # Generate Allure report
```

### Logger Methods

```typescript
Logger.info(msg)              // Info level
Logger.warn(msg)              // Warning level
Logger.error(msg, error)      // Error level
Logger.debug(msg)             // Debug level
Logger.logPageState(url, title)
Logger.logElementAction(action, selector)
Logger.logAssertion(expected, actual, result)
```

### Screenshot Methods

```typescript
await this.takeScreenshot(name)        // With logging
await this.page?.screenshot({ ... })   // Direct Playwright
```

---

## Next Steps

1. Run example tests: `npm run bdd`
2. View generated reports in `allure-results/`
3. Generate Allure report: `npm run allure:report`
4. Try parallel execution: `npm run bdd:parallel`
5. Add logging to your own scenarios
6. Explore custom reporters for your CI/CD

---

For more information, see:
- [Allure Framework](https://docs.qameta.io/allure/)
- [Cucumber.js Parallel](https://github.com/cucumber/cucumber-js)
- [Playwright Screenshots](https://playwright.dev/docs/api/class-page#page-screenshot)
